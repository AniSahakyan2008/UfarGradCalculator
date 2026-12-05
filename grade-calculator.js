    const semesters = [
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
    const storageKey = "semester-grade-calculator-v1";
    const subjectList = semesters.flatMap(semester => semester.blocks.flatMap(block => block.subjects.map(subject => ({ id: subject[0], name: subject[1], ects: subject[2], semester: semester.id }))));

    function format(value) {
      return Number.isFinite(value) ? value.toFixed(2) : "—";
    }

    function average(subjects, grades) {
      const evaluated = subjects.filter(subject => grades[subject.id] !== undefined);
      if (!evaluated.length) return null;
      const credits = evaluated.reduce((sum, subject) => sum + subject.ects, 0);
      return evaluated.reduce((sum, subject) => sum + grades[subject.id] * subject.ects, 0) / credits;
    }

    function statusFor(subject, grades) {
      const grade = grades[subject.id];
      return grade === undefined ? "pending" : grade >= 10 ? "pass" : "fail";
    }

    let storageAvailable = true;
    let grades = loadGrades();

    function loadGrades() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
        return Object.fromEntries(Object.entries(saved).filter(([id, value]) => subjectList.some(subject => subject.id === id) && typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 20));
      } catch (error) {
        storageAvailable = false;
        return {};
      }
    }







    function renderSemesters() {
      const root = document.getElementById("semesters");
      root.innerHTML = semesters.map(semester => {
        const subjects = semester.blocks.flatMap(block => block.subjects.map(([id, name, ects]) => ({ id, name, ects })));
        const evaluatedCount = subjects.filter(subject => grades[subject.id] !== undefined).length;
        const semesterAverage = average(subjects, grades);
        return `<article class="semester-card" data-semester="${semester.id}">
          <header class="semester-head"><h3>${semester.title}</h3><div class="semester-average"><strong data-semester-average="${semester.id}">${semesterAverage === null ? "—" : `${format(semesterAverage)} / 20`}</strong><span>weighted average</span></div></header>
          <div class="semester-meta"><span data-semester-evaluated="${semester.id}">${evaluatedCount} / 9 subjects evaluated</span><span data-semester-credits="${semester.id}">${subjects.filter(subject => statusFor(subject, grades) === "pass").reduce((sum, subject) => sum + subject.ects, 0)} / 30 ECTS passed</span></div>
          <div class="blocks">${semester.blocks.map(block => {
            const blockSubjects = block.subjects.map(([id, name, ects]) => ({ id, name, ects }));
            const blockAverage = average(blockSubjects, grades);
            const blockCredits = blockSubjects.filter(subject => grades[subject.id] !== undefined).reduce((sum, subject) => sum + subject.ects, 0);
            return `<section class="block block-${block.style}" data-block="${block.id}"><div class="block-head"><span class="block-title">${block.title}</span><span class="block-average">${blockAverage === null ? "—" : `${format(blockAverage)} / 20`} · ${blockCredits}/${blockSubjects.reduce((sum, subject) => sum + subject.ects, 0)} ECTS evaluated</span></div>
              <div class="table-head"><span>Subject</span><span>ECTS</span><span>Grade / 20</span></div>
              ${blockSubjects.map(subject => {
                const grade = grades[subject.id];
                const status = statusFor(subject, grades);
                const statusLabel = status === "pass" ? "PASS · meets the 10/20 minimum" : status === "fail" ? "FAIL · needs at least 10/20" : "NOT EVALUATED";
                return `<div class="subject-row status-${status}" data-subject-row="${subject.id}"><label class="subject-name" for="grade-${subject.id}">${subject.name}</label><span class="subject-coef">${subject.ects} ECTS</span><input class="grade-input" id="grade-${subject.id}" data-subject="${subject.id}" type="number" min="0" max="20" step="0.01" inputmode="decimal" placeholder="—" value="${grade === undefined ? "" : grade}" aria-label="${subject.name} grade from 0 to 20" aria-invalid="false"><span class="subject-status">${statusLabel}</span></div>`;
              }).join("")}</section>`;
          }).join("")}</div></article>`;
      }).join("");
    }

    function renderSummary() {
      const evaluated = subjectList.filter(subject => grades[subject.id] !== undefined);
      const failed = subjectList.filter(subject => statusFor(subject, grades) === "fail");
      const pending = subjectList.filter(subject => statusFor(subject, grades) === "pending");
      const passed = subjectList.filter(subject => statusFor(subject, grades) === "pass");
      const completedCredits = passed.reduce((sum, subject) => sum + subject.ects, 0);
      const currentAverage = average(subjectList, grades);
      const fullyEvaluated = pending.length === 0;
      const annual = fullyEvaluated ? currentAverage : null;

      document.getElementById("annual-average").textContent = annual === null ? "—" : `${format(annual)} / 20`;
      document.getElementById("annual-caption").textContent = annual === null ? `${pending.length} subject${pending.length === 1 ? "" : "s"} still pending` : "All 60 ECTS evaluated";
      document.getElementById("ects-completed").textContent = `${completedCredits} / 60`;
      document.getElementById("average-difference").textContent = currentAverage === null ? "—" : `${currentAverage - 10 >= 0 ? "+" : ""}${format(currentAverage - 10)} pts`;
      document.getElementById("subject-counts").textContent = `${passed.length} · ${failed.length} · ${pending.length}`;
      document.getElementById("progress-label").textContent = `${evaluated.length} of ${subjectList.length} subjects evaluated`;
      document.getElementById("progress-fill").style.width = `${evaluated.length / subjectList.length * 100}%`;
      const progress = document.getElementById("progress-bar");
      progress.setAttribute("aria-valuemax", subjectList.length);
      progress.setAttribute("aria-valuenow", evaluated.length);

      const result = failed.length ? "FAIL" : pending.length ? "PENDING" : "PASS";
      const card = document.getElementById("decision-card");
      card.dataset.result = result;
      document.getElementById("decision-badge").textContent = result;
      document.getElementById("decision-title").textContent = result === "FAIL" ? "You have one or more subjects to improve" : result === "PASS" ? "You passed every subject" : "Your final decision is pending";
      document.getElementById("decision-text").textContent = result === "FAIL"
        ? "Your final result is FAIL because every individual subject must be at least 10/20. A high overall average cannot compensate for a failed subject."
        : result === "PASS"
          ? "All required grades are entered and every subject meets the 10/20 minimum."
          : "Enter grades for all subjects. You need at least 10/20 in every subject to pass.";
      const lists = document.getElementById("decision-lists");
      const failedHtml = failed.length ? `<ul class="issue-list"><strong>Needs improvement (${failed.length})</strong>${failed.map(subject => `<li>${subject.name} · Semester ${subject.semester} · ${format(grades[subject.id])}/20</li>`).join("")}</ul>` : "";
      const pendingHtml = pending.length && (failed.length || evaluated.length) ? `<ul class="pending-list"><strong>Still pending (${pending.length})</strong>${pending.map(subject => `<li>${subject.name} · Semester ${subject.semester}</li>`).join("")}</ul>` : "";
      lists.innerHTML = failedHtml + pendingHtml;
      document.getElementById("storage-warning").style.display = storageAvailable ? "none" : "block";
      document.getElementById("storage-warning").textContent = storageAvailable ? "" : "Browser storage is unavailable. Grades entered in this session may not remain after you close or refresh the page.";
      document.getElementById("save-status").textContent = storageAvailable ? "Saved on this device" : "Saving unavailable";
    }

    function updateGradeViews() {
      for (const semester of semesters) {
        const subjects = semester.blocks.flatMap(block => block.subjects.map(([id, name, ects]) => ({ id, name, ects })));
        const evaluatedCount = subjects.filter(subject => grades[subject.id] !== undefined).length;
        const passedCredits = subjects.filter(subject => statusFor(subject, grades) === "pass").reduce((sum, subject) => sum + subject.ects, 0);
        const semesterAverage = average(subjects, grades);
        document.querySelector(`[data-semester-average="${semester.id}"]`).textContent = semesterAverage === null ? "—" : `${format(semesterAverage)} / 20`;
        document.querySelector(`[data-semester-evaluated="${semester.id}"]`).textContent = `${evaluatedCount} / 9 subjects evaluated`;
        document.querySelector(`[data-semester-credits="${semester.id}"]`).textContent = `${passedCredits} / 30 ECTS passed`;

        for (const block of semester.blocks) {
          const blockSubjects = block.subjects.map(([id, name, ects]) => ({ id, name, ects }));
          const blockAverage = average(blockSubjects, grades);
          const blockCredits = blockSubjects.filter(subject => grades[subject.id] !== undefined).reduce((sum, subject) => sum + subject.ects, 0);
          const totalCredits = blockSubjects.reduce((sum, subject) => sum + subject.ects, 0);
          document.querySelector(`[data-block="${block.id}"] .block-average`).textContent = `${blockAverage === null ? "—" : `${format(blockAverage)} / 20`} · ${blockCredits}/${totalCredits} ECTS evaluated`;
        }
      }

      for (const subject of subjectList) {
        const row = document.querySelector(`[data-subject-row="${subject.id}"]`);
        const status = statusFor(subject, grades);
        const statusLabel = status === "pass" ? "PASS · meets the 10/20 minimum" : status === "fail" ? "FAIL · needs at least 10/20" : "NOT EVALUATED";
        row.className = `subject-row status-${status}`;
        row.querySelector(".subject-status").textContent = statusLabel;
      }
      renderSummary();
    }

    function render() {
      renderSemesters();
      updateGradeViews();
    }

    function persist() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(grades));
        storageAvailable = true;
      } catch (error) {
        storageAvailable = false;
      }
      updateGradeViews();
    }

    document.getElementById("semesters").addEventListener("input", event => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.matches(".grade-input")) return;
      const id = input.dataset.subject;
      if (!subjectList.some(subject => subject.id === id)) return;
      if (input.value === "") {
        delete grades[id];
        input.setAttribute("aria-invalid", "false");
        persist();
        return;
      }
      if (!input.validity.valid || input.value.trim() === "") {
        input.setAttribute("aria-invalid", "true");
        document.getElementById("save-status").textContent = "Grade must be 0–20";
        return;
      }
      const grade = input.valueAsNumber;
      if (!Number.isFinite(grade) || grade < 0 || grade > 20) {
        input.setAttribute("aria-invalid", "true");
        return;
      }
      input.setAttribute("aria-invalid", "false");
      grades[id] = grade;
      persist();
    });

    document.getElementById("reset-grades").addEventListener("click", () => {
      if (!window.confirm("Clear every saved grade for both semesters?")) return;
      grades = {};
      render();
      persist();
    });

    try {
      render();
    } catch (error) {
      const fallback = document.getElementById("js-fallback");
      if (fallback) {
        const heading = document.createElement("strong");
        heading.textContent = "Grade entry failed to start. ";
        const detail = error instanceof Error ? error.message : String(error);
        fallback.replaceChildren(heading, document.createTextNode(detail));
        fallback.hidden = false;
      }
      console.error("Grade calculator initialization failed.", error);
    }
  
