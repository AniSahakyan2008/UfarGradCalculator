# AI Assistance

This page explains which AI tool was used while working on the semester grade calculator and what role it played.

## Tools Used
- **AI assistant:** GitHub Copilot in Microsoft Visual Studio
- **Model for this session:** GPT-6 Luna
- **Project technology:** ASP.NET Core, plus HTML, CSS, and JavaScript for the calculator webpage

## How AI Assisted
AI assistance was used to help develop and refine the calculator, work through code changes, and prepare project documentation.

The student described the project goals and requirements, reviewed the results, and made decisions about the requested features.

## Important
This is an AI-assisted project, Ai helped to write the codes however the fixes and the guidance was done by us, students.


## Prompts by Team Member

### Ani Sahakyan
**AI assistant:** GitHub Copilot in Microsoft Visual Studio
**Tool** GPT-6

1. **"How do I create a new branch in Git?"**
   - **Purpose:** Understand how to create a separate branch to work on project changes without modifying the main branch.
   - **Result:** Learned how to create and switch to a new branch using `git switch -c`, and how to push the branch to GitHub.

2. **"How should I invite my groupmates to collaborate on our GitHub project?"**
   - **Purpose:** Understand how to organize teamwork and allow other members to contribute to the repository.
   - **Result:** Learned how to invite collaborators and organize contributions using separate branches and Pull Requests.

3. **"Can you review the structure of my project and identify possible improvements in its organization and code readability?"**
   - **Purpose:** Evaluate the existing project structure and identify opportunities to improve maintainability, organization, and code quality.
   - **Result:** Received suggestions for improving code organization, separating responsibilities, and making the project easier to understand and maintain.

4. **"I noticed that the percentage displayed for individual subjects does not seem correct. Can you help me identify the issue in my calculation logic without changing the entire implementation?"**
   - **Purpose:** Investigate a calculation inconsistency while preserving the existing project architecture and identifying the source of the problem.
   - **Result:** Analyzed the distinction between individual subject results, block-level calculations, and the overall ECTS-weighted average. Identified the need to calculate each percentage using the appropriate denominator.

5. **"Can you help me improve the clarity and professionalism of my project documentation without changing its technical meaning?"**
   - **Purpose:** Polish the documentation to make the project's functionality, requirements, and implementation decisions easier for other developers and lecturers to understand.
   - **Result:** Improved explanations, terminology, sentence structure, and overall consistency while preserving the original technical information.

6. **"Can you help me design meaningful test cases for my application, including normal scenarios and boundary conditions?"**
   - **Purpose:** Develop a more systematic testing approach instead of relying only on checking whether the application works with ordinary inputs.
   - **Result:** Identified relevant test scenarios for grade calculations, ECTS weighting, passing conditions, missing values, and data persistence.

7. **"Can you explain the possible consequences of changing this part of the code and whether it could affect other calculations?"**
   - **Purpose:** Understand dependencies between different components before modifying the implementation.
   - **Result:** Used the explanations to evaluate potential side effects and make more informed decisions when modifying the project.

### Mery Mkrtchyan
**Tool:** Claude (Anthropic)

1. "How do we send our project to the lecturer? We have work in Git."
   - Purpose: understand how to submit the GitHub repo link and the live app link
   - Result: learned we need the repo URL and a GitHub Pages URL

2. "How did you know the repository is public?"
   - Purpose: verify the repository visibility
   - Result: checked the "Public" label next to the repository name

3. "I am on my phone" (when GitHub Settings showed "You don't have access")
   - Purpose: enable GitHub Pages using a mobile browser
   - Result: used "Desktop site" mode and set up Pages for the main branch

4. "Now she says this" (screenshot of the lecturer's feedback)
   - Purpose: understand the requested fixes (markdown format, TESTING.md, removing unused files)
   - Result: deleted the unused files in a separate commit and started TESTING.md and AI_USAGE.md

5. "This is the app we made,now we should test it, how can we do that,help me with some questions please.
   - Purpose:create a TESTING.md template based on the real app behavior
   - Result: used the template, then ran the test cases ourselves and filled in the real results

### Natali Asatryan

1. "Why does my grade calculator show NaN when a field is empty?"
   - **Purpose:** fix a bug in the calculation
   - **Result:** added a check for empty values in grade-calculations.js
     
   2. "What test cases should I write for a function that calculates a weighted average?"
   - **Purpose:** decide what to test
   - **Result:** added tests for 0, 10 and 20 and for empty input
     
     3. "How do I delete a file from GitHub on my phone?"
   - **Purpose:** remove unused files from the main branch
   - **Result:** deleted the files in a separate commit
     
    4. "Explain this README format and how to write markdown headings and lists"
   - **Purpose:** format the .md files correctly
   - **Result:** rewrote the file with # headings and - lists
     
