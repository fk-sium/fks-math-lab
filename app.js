const $=id=>document.getElementById(id);
const names={calculator:"Scientific calculator",solver:"Equation solver",calculus:"Calculus tools",graph:"Graph visualizer",matrices:"Linear algebra",statistics:"Statistics"};
let pyodidePromise=null;
async function getSympy(){
 if(pyodidePromise)return pyodidePromise;
 pyodidePromise=(async()=>{
  if(!window.loadPyodide)await new Promise((resolve,reject)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";s.onload=resolve;s.onerror=()=>reject(Error("Could not load Python. Check your internet connection."));document.head.appendChild(s);});
  const py=await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});await py.loadPackage("sympy");py.runPython("import sympy as sp, json\nx = sp.symbols('x')");return py;
 })().catch(e=>{pyodidePromise=null;throw e;});return pyodidePromise;
}
function calculate(){const input=$("calc-input"),out=$("calc-result"),msg=$("calc-message"),expr=input.value.trim();if(!expr){msg.textContent="Enter an expression first.";return;}try{if(!window.math)throw Error("Math engine is loading. Try again.");const v=math.evaluate(expr);out.textContent=typeof v==="number"?Number(v.toPrecision(12)).toString():math.format(v,{precision:12});msg.textContent="Calculated successfully.";}catch(e){out.textContent="—";msg.textContent=e.message||"Invalid expression.";}}
function bindCalc(){$("solve-btn").onclick=calculate;$("calc-input").onkeydown=e=>{if(e.key==="Enter")calculate();};$("clear-btn").onclick=()=>{$("calc-input").value="";$("calc-result").textContent="—";$("calc-message").textContent="Enter an expression to get started.";};$("keypad").onclick=e=>{const b=e.target.closest("[data-insert]");if(!b)return;const i=$("calc-input");i.setRangeText(b.dataset.insert,i.selectionStart,i.selectionEnd,"end");i.focus();};}
const calcHTML='<div class="calculator-layout"><div class="calc-main"><label class="field-label" for="calc-input">Expression</label><input id="calc-input" class="expression" placeholder="e.g. (25 * 4) / 2 + sqrt(81)" autocomplete="off"><div class="keypad" id="keypad">'+["7","8","9","/","sqrt(","4","5","6","*","^","1","2","3","-","pi","0",".","(",")","+"].map((v,i)=>'<button class="'+([3,8,13,19].includes(i)?"operator":[4,9,14].includes(i)?"muted":"")+'" data-insert="'+v+'">'+({"sqrt(":"√","/":"÷","*":"×","-":"−","^":"xʸ","pi":"π"}[v]||v)+'</button>').join("")+'</div><div class="calc-actions"><button id="clear-btn" class="secondary">Clear</button><button id="solve-btn" class="primary">Calculate →</button></div></div><div class="result-panel"><div class="result-label">RESULT</div><div id="calc-result" class="result-value">—</div><div id="calc-message" class="result-hint">Enter an expression to get started.</div><hr><b>Quick tip</b><p class="tip">Try sin(), cos(), log(), sqrt(), pi and e.</p></div></div>';
const info={solver:["Solve an equation","Enter an expression equal to zero. Example: x^2 - 5*x + 6 = 0."],calculus:["Calculus operations","Choose an operation and enter a function of x."],graph:["Plot a function","Enter a function of x, such as sin(x) or x^2 - 4."],matrices:["Matrix workspace","Enter matrix rows separated by semicolons, e.g. 1,2;3,4."],statistics:["Descriptive statistics","Enter numbers separated by commas, e.g. 4, 8, 6, 10, 12."]};
function output(s){const el=$("tool-output");el.hidden=false;el.textContent=s;}
async function symbolic(){
 const target=location.hash.slice(1),expr=$("tool-expression").value.trim(),btn=$("tool-run");if(!expr){output("Please enter a mathematical expression.");return;}
 btn.disabled=true;btn.textContent="Starting SymPy…";output("Loading the in-browser Python mathematics engine. The first launch may take a little while.");
 try{
  const py=await getSympy(),mode=target==="solver"?"solve":$("calculus-operation").value,point=$("limit-point")?.value.trim()||"0";
  py.globals.set("user_expr",expr.replace(/\^/g,"**"));py.globals.set("operation",mode);py.globals.set("limit_point",point);
  const raw=py.runPython(`
expr = sp.sympify(user_expr, locals={'x': x})
steps = []
if operation == "solve":
    equation = sp.Eq(expr, 0)
    factored = sp.factor(expr)
    steps.append("Start with the equation: " + sp.sstr(equation))
    if factored != expr:
        steps.append("Factor the expression: " + sp.sstr(factored) + " = 0")
        steps.append("Apply the zero-product property: set each factor equal to zero.")
    else:
        steps.append("Rearrange the equation so one side is zero.")
    answer = sp.solve(equation, x)
    steps.append("Solve for x: " + sp.sstr(answer))
elif operation in ("differentiate", "integrate"):
    is_integral = operation == "integrate"
    label = "integral" if is_integral else "derivative"
    steps.append("Start with f(x) = " + sp.sstr(expr))
    if expr.is_polynomial(x):
        poly = sp.Poly(expr, x)
        steps.append(("Integrate" if is_integral else "Differentiate") + " each polynomial term separately:")
        for (power,), coeff in poly.terms():
            term = coeff*x**power
            if is_integral:
                changed = coeff*x**(power+1)/sp.Integer(power+1) if power != -1 else coeff*sp.log(sp.Abs(x))
                rule = "∫ a·xⁿ dx = a·x⁽ⁿ⁺¹⁾/(n+1)" if power != -1 else "∫ 1/x dx = ln|x|"
            else:
                changed = coeff*power*x**(power-1) if power != 0 else sp.Integer(0)
                rule = "d/dx (a·xⁿ) = a·n·x⁽ⁿ⁻¹⁾"
            steps.append(sp.sstr(term) + "  →  " + sp.sstr(changed) + "   [" + rule + "]")
    else:
        steps.append("Identify the applicable differentiation/integration rules for this expression (such as the power, product, quotient or chain rule).")
    answer = sp.integrate(expr, x) if is_integral else sp.diff(expr, x)
    steps.append(("Antiderivative" if is_integral else "Differentiate and simplify") + ": " + sp.sstr(answer) + (" + C" if is_integral else ""))
    if is_integral: steps.append("Remember to include the constant of integration, C.")
elif operation == "limit":
    point_expr = sp.sympify(limit_point)
    substituted = expr.subs(x, point_expr)
    steps.append("Evaluate the limit as x approaches " + sp.sstr(point_expr) + ".")
    steps.append("Try direct substitution: " + sp.sstr(substituted) + ".")
    if substituted.is_finite and substituted.is_number and substituted not in (sp.nan, sp.zoo):
        steps.append("Direct substitution gives a finite value, so the limit is " + sp.sstr(substituted) + ".")
    else:
        steps.append("Direct substitution is indeterminate or undefined; SymPy evaluates the limiting behaviour.")
    answer = sp.limit(expr, x, point_expr)
    steps.append("Limit: " + sp.sstr(answer))
result = {"answer": sp.sstr(answer), "steps": steps}
json.dumps(result)
  `);
  const data=JSON.parse(String(raw));const box=$("tool-output");box.hidden=false;box.innerHTML='<div class="step-result"><div class="result-label">FINAL ANSWER</div><div class="step-answer"></div><div class="steps-heading">HOW WE GOT THERE</div><ol class="steps-list"></ol><div class="engine-note">Computed locally in your browser with Python + SymPy. Steps are rule-based learning guidance, not a complete proof for every expression.</div></div>';
  box.querySelector(".step-answer").textContent=data.answer+(mode==="integrate"?" + C":"");const list=box.querySelector(".steps-list");data.steps.forEach(s=>{const li=document.createElement("li");li.textContent=s;list.appendChild(li);});
 }catch(e){output("Could not compute this expression. Check its syntax and try again.\n"+(e.message||e));}
 finally{btn.disabled=false;btn.textContent=target==="solver"?"Solve equation →":"Calculate →";}
}
function plot(){const expr=$("tool-expression").value.trim();try{if(!window.math||!window.Plotly)throw Error("Graph libraries are still loading.");const x=[],y=[];for(let n=-10;n<=10.001;n+=.1){x.push(+n.toFixed(2));try{const v=math.evaluate(expr,{x:n});y.push(typeof v==="number"&&Number.isFinite(v)?v:null);}catch{y.push(null);}}$("graph-output").hidden=false;Plotly.newPlot("graph-output",[{x,y,type:"scatter",mode:"lines",line:{color:"#6579ee",width:3}}],{margin:{l:45,r:15,t:15,b:35},paper_bgcolor:"#fff",plot_bgcolor:"#fff",xaxis:{gridcolor:"#e8ebf1"},yaxis:{gridcolor:"#e8ebf1"}},{responsive:true,displayModeBar:false});output("Graph plotted for y = "+expr);}catch(e){output(e.message);}}
function stats(){try{const a=$("tool-expression").value.split(",").map(Number);if(!a.length||a.some(n=>!Number.isFinite(n)))throw Error("Enter valid comma-separated numbers.");const s=[...a].sort((x,y)=>x-y),m=a.reduce((x,y)=>x+y,0)/a.length,med=a.length%2?s[(a.length-1)/2]:(s[a.length/2-1]+s[a.length/2])/2,sd=Math.sqrt(a.reduce((t,v)=>t+(v-m)**2,0)/a.length);output("Count: "+a.length+" | Sum: "+a.reduce((x,y)=>x+y,0)+" | Mean: "+m.toFixed(4)+" | Median: "+med+" | Population SD: "+sd.toFixed(4));}catch(e){output(e.message);}}
function matrix(){try{const a=$("tool-expression").value.split(";").map(r=>r.split(",").map(Number));if(a.some(r=>r.length!==a[0].length||r.some(n=>!Number.isFinite(n))))throw Error("Enter a rectangular matrix, e.g. 1,2;3,4.");if(a.length!==a[0].length)throw Error("Determinant needs a square matrix.");output("Determinant: "+math.det(a)+" | Trace: "+math.trace(a));}catch(e){output(e.message);}}
function navigate(target){
 document.querySelectorAll(".nav-item").forEach(e=>e.classList.toggle("active",e.dataset.target===target));document.querySelectorAll(".module-card").forEach(e=>e.classList.toggle("selected",e.dataset.target===target));$("page-title").textContent=names[target];$("tool-title").textContent=names[target];location.hash=target;
 if(target==="calculator"){$("tool-content").innerHTML=calcHTML;bindCalc();return;}
 const d=info[target],example=target==="solver"?"x^2 - 5*x + 6":target==="calculus"?"x^3 + 2*x^2 - 5*x":target==="graph"?"sin(x)":target==="matrices"?"1,2;3,4":"4, 8, 6, 10, 12";
 let controls='';if(target==="calculus")controls='<div class="tool-row"><select id="calculus-operation" class="tool-input"><option value="differentiate">Differentiate</option><option value="integrate">Integrate</option><option value="limit">Find limit</option></select><input id="limit-point" class="tool-input" style="max-width:110px;display:none" placeholder="x approaches" value="0"></div>';
 $("tool-content").innerHTML='<div class="placeholder"><h4>'+d[0]+'</h4>'+d[1]+controls+'<div class="tool-row"><input id="tool-expression" class="tool-input" value="'+example+'" aria-label="Mathematical expression"><button class="primary" id="tool-run">'+(target==="graph"?"Plot function →":target==="solver"?"Solve equation →":target==="calculus"?"Calculate →":"Run →")+'</button></div><div id="tool-output" class="tool-output" hidden></div><div id="graph-output" class="graph-box" hidden></div></div>';
 $("tool-run").onclick=target==="graph"?plot:target==="statistics"?stats:target==="matrices"?matrix:(target==="solver"||target==="calculus")?symbolic:()=>{};
 if(target==="calculus")$("calculus-operation").onchange=()=>{$("limit-point").style.display=$("calculus-operation").value==="limit"?"block":"none";};
}
document.querySelectorAll("[data-target]").forEach(e=>e.addEventListener("click",()=>navigate(e.dataset.target)));bindCalc();if(location.hash&&names[location.hash.slice(1)])navigate(location.hash.slice(1));