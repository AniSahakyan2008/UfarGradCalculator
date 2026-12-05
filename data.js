export const semesters = [
      {
        id: "A1", title: "Semester A1", blocks: [
          { id: 1, title: "Block 1 · Mathematics & related", style: "blue", subjects: [["mathematics-1", "Mathematics 1", 6], ["analytic-geometry", "Analytic Geometry and Algebra", 4], ["descriptive-statistics", "Descriptive Statistics", 3]] },
          { id: 2, title: "Block 2 · Informatics", style: "yellow", subjects: [["applied-informatics", "Applied Informatics", 4], ["generative-ai", "Generative AI: Creativity and Practical Tools", 1], ["becoming-student", "Becoming a Student", 3]] },
          { id: 3, title: "Block 3 · French", style: "gray", subjects: [["french-a1", "French", 5]] },
          { id: 4, title: "Block 4 · English & elective", style: "orange", subjects: [["english-a1", "English", 3], ["elective-a1", "Elective", 1]] }
        ]
      },
      {
        id: "A2", title: "Semester A2", blocks: [
          { id: 5, title: "Block 5 · Mathematics & related", style: "blue", subjects: [["mathematics-2", "Mathematics 2", 6], ["probability-theory", "Probability Theory", 3], ["discrete-mathematics", "Discrete Mathematics", 4]] },
          { id: 6, title: "Block 6 · Informatics", style: "yellow", subjects: [["applied-informatics-python", "Applied Informatics (Python)", 4], ["low-code", "Low-Code/No-Code Programming", 1], ["a2-third-subject", "A2 3-ECTS subject (name not provided)", 3]] },
          { id: 7, title: "Block 7 · French", style: "gray", subjects: [["french-a2", "French", 5]] },
          { id: 8, title: "Block 8 · English & elective", style: "orange", subjects: [["english-a2", "English", 3], ["elective-a2", "Elective", 1]] }
        ]
      }
 ];
export const storageKey = "semester-grade-calculator-v1";
export const subjectList = semesters.flatMap(semester => semester.blocks.flatMap(block => block.subjects.map(subject => ({ id: subject[0], name: subject[1], ects: subject[2], semester: semester.id }))));
