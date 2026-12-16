# FK's Math Lab

**Explore. Calculate. Understand.**

A responsive, dark-first university mathematics workspace for learning, solving and visualising mathematics. It is a static GitHub Pages application using JavaScript libraries and Python + SymPy in the browser through Pyodide.

## Implemented modules

- **Scientific calculator:** numerical expressions, trigonometry, logarithms, powers and roots.
- **Equation solver:** symbolic roots of equations in x.
- **Calculus:** symbolic differentiation, integration and limits, with guided learning notes.
- **Graph visualizer:** interactive function plots.
- **Linear algebra:** determinant, inverse, transpose, trace, rank, reduced row echelon form, eigenvalues, matrix addition, subtraction and multiplication.
- **Statistics:** count, sum, mean, median, mode, minimum, maximum, range, sample variance and sample standard deviation.
- **Linear regression:** fitted line and coefficient of determination (R²) from paired X/Y data.
- **Probability:** binomial point probabilities and normal distribution PDF/CDF calculations.
- **Differential equations:** symbolic ordinary differential equation solving using SymPy.
- **Practice centre:** quick questions with answer checking and a session score.
- **Saved work:** save recent calculations locally in the current browser and export them as JSON.

## Differential equation input

Use explicit SymPy derivative notation, for example:

`Derivative(y(x),x) - y(x)`

The current ODE tool treats the entered expression as equal to zero and asks SymPy for a general solution.

## Technology

HTML, CSS, JavaScript, math.js, Plotly.js, Pyodide and SymPy.

The Python engine downloads on first use of symbolic tools. The first startup may take a little while. Computation runs in the browser; no application backend or API key is required.

## Important limitations

- Guided working is currently concise rule-based learning guidance, not a full proof or a complete derivation for every expression.
- The practice centre currently contains a small starter set of questions.
- Saved work uses browser local storage. It does not sync across devices and may be cleared if browser data is removed.
- Probability currently covers binomial point probabilities and normal PDF/CDF, not every distribution or cumulative interval.
- Regression currently implements simple linear regression, not multiple regression or inferential tests.
- ODE support depends on the types of equations SymPy can solve symbolically.

## Deploy

1. Open repository Settings → Pages.
2. Select **GitHub Actions** as the build and deployment source.
3. Commits to `main` deploy automatically using `.github/workflows/deploy.yml`.

## Next improvements

1. Test each module against a broader set of university-level examples.
2. Add probability intervals, more distributions and regression diagnostics.
3. Expand differential equation classes and solution explanations.
4. Add learning topics, larger practice banks and persistent progress analytics.
5. Improve accessibility, input validation and mobile testing.

© 2026 FK's Math Lab