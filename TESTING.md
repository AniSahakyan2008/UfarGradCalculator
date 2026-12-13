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

## Automated Checks
GitHub Actions runs on push (see `.github/workflows`).

## Conclusion
(Write the results after testing.)
