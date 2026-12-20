# FK's Math Lab

**Explore. Calculate. Understand.**

A responsive, dark-first university mathematics workspace for learning, solving and visualising mathematics. It is a static GitHub Pages application using JavaScript libraries and Python + SymPy in the browser through Pyodide.

## Modules

- **Scientific calculator:** numerical expressions, trigonometry, logarithms, powers and roots.
- **Equation solver:** symbolic roots of equations in x, with substitution checks for returned roots.
- **Calculus:** symbolic differentiation, integration and limits, with guided learning notes and antiderivative verification.
- **Graph visualizer:** interactive function plots with adjustable x-range and sampling interval, plus zoom and pan.
- **Linear algebra:** determinant, inverse, transpose, trace, rank, reduced row echelon form, eigenvalues, matrix addition, subtraction and multiplication.
- **Statistics:** count, sum, mean, median, mode, minimum, maximum, range, sample variance and sample standard deviation.
- **Linear regression:** fitted line and coefficient of determination (R²) from paired X/Y data.
- **Probability:** binomial point probabilities and normal distribution PDF/CDF calculations.
- **Differential equations:** symbolic ordinary differential equation solving using SymPy, with a substitution-residual check.
- **Practice centre:** a 16-question starter bank with topic and difficulty filters, explanations and locally stored session progress.
- **Saved work:** searchable calculations stored in the current browser, with individual deletion and JSON export.

## Mathematical input

Use standard mathematical notation in the expression fields, for example:

- `x^2 - 5*x + 6 = 0` for an equation
- `sin(x)` for a trigonometric expression
- `Derivative(y(x),x) - y(x)` for an ordinary differential equation

Use explicit multiplication signs where practical, such as `2*x`. The ODE tool treats the entered expression as equal to zero and asks SymPy for a general solution.

## Guided solutions and PDF

Symbolic results can include staged worked steps. These are learning aids, not a complete proof for every possible expression. The PDF export creates a separate print-friendly A4 answer sheet with the question and revealed solution steps. Browser print settings and external MathJax loading can affect the final print result; inspect the print preview before saving or submitting an answer sheet.

## Technology and privacy

HTML, CSS, JavaScript, math.js, Plotly.js, Pyodide and SymPy.

The Python engine downloads on first use of symbolic tools. The first startup may take a little while. Computation runs in the browser; no application backend or API key is required. Saved calculations and practice progress are stored in browser local storage. They do not sync across devices and may be cleared if browser data is removed.

## Known limitations

- The practice centre is a small starter bank, not a comprehensive question library or adaptive assessment system.
- Guided working is rule-based and concise; some advanced expressions may receive a shorter explanation than a textbook solution.
- Probability currently covers binomial point probabilities and normal PDF/CDF, not every distribution or cumulative interval.
- Regression currently implements simple linear regression, not multiple regression or inferential tests.
- ODE support depends on the types of equations SymPy can solve symbolically.
- The PDF output has not been visually verified across browsers and printers. Always check print preview.
- The application still needs broad browser/device testing and a larger set of independently checked university-level test cases.

## Deploy

1. Open repository Settings → Pages.
2. Select **GitHub Actions** as the build and deployment source.
3. Commits to `main` deploy automatically using `.github/workflows/deploy.yml`.

© 2026 FK's Math Lab
