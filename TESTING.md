# Testing

## Overview
This document describes how we tested the Semester Grade Calculator:
https://anisahakyan2008.github.io/UfarGradCalculator/

## Manual Test Cases

| # | Scenario | Expected result | Status |
|---|----------|-----------------|--------|
| 1 | Open the page with no grades | Decision is PENDING, ECTS 0 / 60, 0 of 18 evaluated | passed|
| 2 | Enter a grade of exactly 10 | Subject counts as passed |passed |
| 3 | Enter a grade below 10 (e.g. 9) | Subject counts as failed |passed |
| 4 | Enter one failed grade and high grades in the rest | Final decision is FAIL despite a high average |passed |
| 5 | Enter only some grades | Annual average shows "—", decision stays PENDING | passed|
| 6 | Enter all 18 grades, all 10 or above | Annual average is shown, decision is PASS, ECTS 60 / 60 |passed |
| 7 | Enter an invalid value (-1, 21, letters) | Value is rejected or an error is shown | passed|
| 8 | Reload the page after entering grades | Grades are still there (saved in the browser) |passed |
| 9 | Click "Clear all grades" | All grades are removed, decision returns to PENDING |passed |

### Main files

| File | Purpose |
|---|---|
| `index.html` | Calculator interface and summary elements |
| `styles.css` | Page layout and visual states |
| `grade-calculator.js` | Active application logic, subject data, rendering, validation, averages, and browser storage |
| `grade-calculations.js` | Exported calculation helper functions; this file is not imported by `index.html` |
| `data.js` | Exported subject and storage data; this file is not imported by `index.html` |
| `program.cs` | ASP.NET Core static-file server configuration |
| `GradeCalculator.csproj` | .NET Web SDK project targeting `net11.0` |

## 2. How the Application Works

- There are 18 subjects: 9 in A1 and 9 in A2.
- A valid grade is a number from 0 through 20.
- Grades below 10 are failed subjects.
- Grades of exactly 10 or above are passing subjects.
- Block and semester averages are weighted by ECTS credits.
- Empty subject values are excluded from intermediate averages.
- The annual average is shown only after all 18 subjects have a valid grade.
- One failed subject makes the final result `FAIL`, even if the annual average is 10 or higher.
- Missing grades make the final result `PENDING` if no subject is failed.
- Grades are stored in browser `localStorage` under `semester-grade-calculator-v1`.
- Clearing grades requires confirmation and removes every saved grade.

## 3. Build and Syntax Checks

### Build the ASP.NET Core project

```powershell
cd "C:\Users\User\Desktop\UfarGradCalculator-main (5)\UfarGradCalculator-main"
dotnet build GradeCalculator.csproj
```

Expected result: the build completes with 0 errors.

The project was verified locally with .NET SDK 11.0.100: build completed successfully with 0 warnings and 0 errors.

### Run all executable checks

Node.js 20 or newer is required.

```powershell
npm run check
```

This command checks both JavaScript files for syntax errors and runs every automated test in `tests/grade-calculations.test.js`.

To run only the Node test suite:

```powershell
npm test
```

The GitHub Actions `js-check` job runs `npm run check` for every push and pull request.

## 4. Run the Browser Application

The supported simple method is to open `index.html` directly in a browser. No C# compiler is required for the calculator itself.

ASP.NET Core is configured to serve static files, but the current server configuration expects files in a `wwwroot` directory. In this repository, the browser files are in the project root. As a result, `dotnet run --project GradeCalculator.csproj` may produce HTTP 404 for `/` unless the files are moved to `wwwroot` or the web root is configured to use the project root.

To stop a local server when testing, use the test runner or close the server process.

## 5. Manual Test Cases

Use a new browser profile or clear `semester-grade-calculator-v1` before starting. Enter grades in the interface and compare the values shown in the UI.

| ID | Steps | Expected result |
|---|---|---|
| T01 | Open the page with no saved grades | 18 subjects are displayed; 0/18 evaluated; ECTS is 0/60; annual average is `—`; result is `PENDING` |
| T02 | Enter 10 in one subject | That subject shows PASS; subject count updates; grade is saved |
| T03 | Enter 9 in one subject | That subject shows FAIL; one failed subject appears in the final decision list |
| T04 | Enter grades in one or more subjects below 10 | Pending subjects remain; result is `PENDING` until every subject is evaluated, unless a failure is present |
| T05 | Enter a failed subject and all remaining subjects above 10 | Annual average is displayed when complete; result is `FAIL`; a high average does not override the failed subject |
| T06 | Enter 10 for all 18 subjects | Annual average is 10.00/20 or the exact weighted average; ECTS is 60/60; result is `PASS` |
| T07 | Enter 20 for all 18 subjects | Annual average is 20.00/20; average difference is `+10.00 pts`; result is `PASS` |
| T08 | Enter a mixed set, for example 6, 12, and 18 | Blocks and semesters use ECTS-weighted averages; subjects with missing grades do not affect the intermediate average |
| T09 | Enter `-1` or `21` | Invalid grade is rejected and not saved; input is marked invalid |
| T10 | Enter text or a non-numeric browser value | Input remains invalid or empty and is not saved |
| T11 | Clear a previously entered grade | Subject becomes pending; grade is removed from the saved values |
| T12 | Reload the page after entering grades | Valid saved grades are restored; summary and subject states are recalculated |
| T13 | Click `Clear all grades` and cancel the confirmation | Grades remain unchanged |
| T14 | Click `Clear all grades` and accept the confirmation | Every subject becomes empty; result returns to `PENDING`; saved grades are removed or replaced with an empty object |
| T15 | Manually add invalid data to `localStorage` | Invalid IDs, non-numeric values, `NaN`, values below 0, and values above 20 are ignored on load |
| T16 | Block browser storage or make `localStorage` unavailable | The page remains usable and displays a saving/storage warning |
| T17 | Disable JavaScript or use a browser with JavaScript disabled | The page shows the `<noscript>` JavaScript-required fallback |
| T18 | Resize the page to a phone and desktop width | Inputs, cards, tables, and summary remain readable without horizontal layout breakage |

## 6. Calculation Test Data

### Weighted block example

Use the Block 1 subjects:

- Mathematics 1: grade 10, 6 ECTS
- Analytic Geometry and Algebra: grade 20, 4 ECTS
- Descriptive Statistics: grade 10, 3 ECTS

Expected weighted average:

```text
((10 × 6) + (20 × 4) + (10 × 3)) / (6 + 4 + 3)
= (60 + 80 + 30) / 13
= 13.076923...
= 13.08 / 20
```

The block should show `13.08 / 20` and `13/13 ECTS evaluated`.

### Semester test

Each semester contains 9 subjects totaling 30 ECTS:

- A1: 30 ECTS
- A2: 30 ECTS
- Annual total: 60 ECTS

Only passed subjects contribute to ECTS completed. A subject contributes its full ECTS value at grades of 10 or above and contributes 0 at grades below 10.

### Boundary values

| Grade | Subject status |
|---|---|
| 0 | FAIL |
| 9.99 | FAIL |
| 10 | PASS |
| 20 | PASS |
| below 0 or above 20 | Invalid |

## 7. Browser Developer-Tools Checks

Open the browser developer tools and confirm:

- The Console has no JavaScript initialization errors.
- Invalid input does not create a stored grade.
- Reloading restores the saved state.
- `localStorage` uses the key `semester-grade-calculator-v1`.
- The clear action does not leave stale subject grades.
- `#annual-average` remains `—` until all 18 grades are entered.
- `#decision-badge` is `PENDING`, `FAIL`, or `PASS` as determined by all subject states.

## 8. Implemented Automated Tests

The Node test suite is in `tests/grade-calculations.test.js` and uses the built-in `node:test` runner, so no third-party packages are required.

The suite verifies:

1. The project contains exactly 18 subjects: 9 in A1 and 9 in A2.
2. Each semester totals 30 ECTS and the annual total is 60 ECTS.
3. Every supported grade from 0.00 to 20.00 in 0.01 increments is checked for percentage and pass/fail status.
4. The exact 10/20 pass boundary and the 9.99/20 fail boundary.
5. Invalid values below 0, above 20, strings, and non-finite numbers.
6. ECTS-weighted block and annual averages.
7. One failed subject causing `FAIL` even when every other subject has the maximum grade.
8. Missing grades producing `PENDING`.
9. All-passing and all-failing academic decisions.

Browser persistence and responsive UI behavior are not automated yet. Continue to use the manual cases in this document for those areas.

## 9. Known Current Gaps

- Browser persistence and UI interaction tests are not yet automated.
- `grade-calculations.js` and `data.js` are separate modules and are not loaded by `index.html`; the automated calculations test their module implementation, while the browser interface uses the equivalent logic in `grade-calculator.js`.
- The ASP.NET server is configured but static files are stored outside `wwwroot`, so `/` currently returns 404 when the server is launched.
- The `A2 3-ECTS subject` is intentionally labeled as a placeholder because its original name was not provided.

## Automated Checks
GitHub Actions runs on push (see `.github/workflows`).

## Conclusion
(Write the results after testing.)
