# UfarGradCalculator
UfarGradCalculator is a semester grade calculator for 18 subjects across Semesters A1 and A2.

How to Use It
Open index.html in a web browser.
Enter each subject grade from 0 to 20.
Grades update the block, semester, and annual averages automatically.
A subject passes with a minimum grade of 10/20.
Enter all grades to receive the final PASS or FAIL result.
Use Clear all grades to remove all saved grades.
Grades are saved in your browser on the current device.

Running with ASP.NET Core
Install a compatible .NET SDK, then run:

bash
dotnet run --project GradeCalculator.csproj
Open https://anisahakyan2008.github.io/UfarGradCalculator/ in your browser.

Calculation Rules
Semester and block averages are weighted by ECTS credits.
The annual average is shown after all 18 grades are entered.
A failed subject makes the overall result FAIL, even if the average is above 10.
Pending grades are excluded from intermediate averages.
Passed subjects count toward the 60/60 ECTS total.
Project Files
index.html — Calculator interface
styles.css — Page design
grade-calculator.js — Calculations and local storage
program.cs — ASP.NET Core server
GradeCalculator.csproj — .NET configuration
