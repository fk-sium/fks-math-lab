# FK's Math Lab

**Explore. Calculate. Understand.**

A university mathematics workspace hosted on GitHub Pages. JavaScript powers the interface and numerical tools; Python + SymPy runs in the browser through Pyodide for symbolic mathematics.

## Current features
- Responsive, dark-first dashboard
- Scientific calculator powered by math.js
- Interactive function graphing powered by Plotly
- Descriptive statistics: count, sum, mean, median and population standard deviation
- Square-matrix determinant and trace
- Symbolic polynomial equation solving
- Symbolic differentiation, integration and limits
- Guided working for supported symbolic operations, including polynomial term-by-term power-rule steps

## Technology
HTML, CSS, JavaScript, math.js, Plotly.js, Pyodide and SymPy.

The Python engine downloads on first use of the equation solver or calculus tools. Its first startup may take a little while. Computation runs locally in the browser; no application backend or API key is required.

**Learning note:** Explanations are rule-based guidance for supported cases. They are not a full proof or a complete derivation for every possible expression.

## Deploy
1. Open repository Settings → Pages.
2. Select **GitHub Actions** as the build and deployment source.
3. Commits to `main` deploy automatically using `.github/workflows/deploy.yml`.

## Next roadmap
1. Broader step-by-step methods for product, quotient and chain rules
2. More matrix operations: inverse, multiplication, eigenvalues and row reduction
3. Probability distributions and regression
4. Differential equations
5. Saved work, practice and learning progress

© 2026 FK's Math Lab