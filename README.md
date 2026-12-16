# FK's Math Lab

**Explore. Calculate. Understand.**

A university mathematics workspace hosted on GitHub Pages. The app uses JavaScript for its interface and numerical tools, with Python + SymPy running locally in the browser through Pyodide for symbolic mathematics.

## Current features
- Responsive, dark-first dashboard
- Scientific calculator powered by math.js
- Interactive function graphing powered by Plotly
- Descriptive statistics: count, sum, mean, median and population standard deviation
- Square-matrix determinant and trace
- Symbolic equation solving using SymPy
- Symbolic differentiation, integration and limits using SymPy

## Technology
- HTML, CSS and JavaScript
- math.js for numerical expression evaluation
- Plotly.js for interactive graphs
- Pyodide + SymPy for in-browser symbolic mathematics

The Python engine is downloaded on first use of the equation solver or calculus tools. Its first startup can take a little while. Computation then runs in the browser; no application backend or API key is required.

## Deploy
1. Open repository Settings → Pages.
2. Select **GitHub Actions** as the build and deployment source.
3. Commits to `main` deploy automatically using `.github/workflows/deploy.yml`.

## Next roadmap
1. Step-by-step derivation explanations
2. More matrix operations: inverse, multiplication, eigenvalues and row reduction
3. Probability distributions and regression
4. Differential equations
5. Saved work, practice and learning progress

© 2026 FK's Math Lab