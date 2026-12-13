import test from "node:test";
import assert from "node:assert/strict";

import {
  MAX_GRADE,
  PASSING_GRADE,
  calculateSubjectPercentage,
  calculateWeightedAverage,
  getSubjectStatus,
  getAcademicStatus,
} from "../grade-calculations.js";
import { semesters, subjectList } from "../data.js";

const GRADE_STEP = 0.01;

function gradesFor(value) {
  return Object.fromEntries(subjectList.map(subject => [subject.id, value]));
}

function assertValidGrade(grade) {
  const percentage = calculateSubjectPercentage(grade);
  assert.ok(
    Number.isFinite(percentage) && Math.abs(percentage - grade * 5) < 0.000000001,
    `percentage for ${grade}`,
  );

  const status = getSubjectStatus(grade);
  assert.equal(status, grade >= PASSING_GRADE ? "pass" : "fail", `status for ${grade}`);
}

test("project defines exactly 18 subjects across A1 and A2", () => {
  assert.equal(semesters.length, 2);
  assert.deepEqual(semesters.map(semester => semester.id), ["A1", "A2"]);
  assert.equal(subjectList.length, 18);

  for (const semester of semesters) {
    const semesterSubjects = subjectList.filter(subject => subject.semester === semester.id);
    assert.equal(semesterSubjects.length, 9);
    assert.equal(semesterSubjects.reduce((sum, subject) => sum + subject.ects, 0), 30);
  }

  assert.equal(subjectList.reduce((sum, subject) => sum + subject.ects, 0), 60);
});

test("every supported grade from 0.00 to 20.00 is checked", () => {
  for (let step = 0; step <= MAX_GRADE / GRADE_STEP; step++) {
    const grade = Number((step * GRADE_STEP).toFixed(2));
    assertValidGrade(grade);
  }

  assertValidGrade(9.99);
  assertValidGrade(10);
  assertValidGrade(20);
});

test("invalid grades do not produce percentages or pass/fail states", () => {
  for (const grade of [-1, -0.01, 20.01, 21, Number.NaN, Infinity, -Infinity]) {
    assert.equal(calculateSubjectPercentage(grade), null);
    assert.equal(getSubjectStatus(grade), "pending");
  }

  assert.equal(calculateSubjectPercentage("10"), null);
});

test("ECTS-weighted block and annual averages are correct", () => {
  assert.equal(calculateWeightedAverage([
    { value: 10, weight: 6 },
    { value: 20, weight: 4 },
    { value: 10, weight: 3 },
  ]), 170 / 13);

  assert.equal(calculateWeightedAverage([]), null);
  assert.equal(calculateWeightedAverage([
    { value: 10, weight: 0 },
    { value: 20, weight: -1 },
  ]), null);

  assert.equal(calculateWeightedAverage([
    { value: 12, weight: 2 },
    { value: 8, weight: 1 },
  ]), 32 / 3);
});

test("every subject ID has a passing and failing academic state", () => {
  for (const subject of subjectList) {
    assert.equal(getSubjectStatus(0), "fail");
    assert.equal(getSubjectStatus(PASSING_GRADE), "pass");
    assert.equal(getSubjectStatus(MAX_GRADE), "pass");
    assert.ok(subject.id.length > 0);
  }
});

test("all grades 0.00 through 20.00 produce PASS or FAIL across all subjects", () => {
  for (let step = 0; step <= MAX_GRADE / GRADE_STEP; step++) {
    const grade = Number((step * GRADE_STEP).toFixed(2));
    const grades = gradesFor(grade);
    const expected = grade >= PASSING_GRADE ? "PASS" : "FAIL";

    assert.equal(getAcademicStatus(subjectList, grades), expected, `academic status for ${grade}`);
  }
});

test("a failed subject makes the final result FAIL despite high remaining grades", () => {
  const grades = gradesFor(MAX_GRADE);
  grades[subjectList[0].id] = 9.99;
  assert.equal(getAcademicStatus(subjectList, grades), "FAIL");
});

test("missing grades make the result PENDING", () => {
  const grades = gradesFor(20);
  delete grades[subjectList.at(-1).id];
  assert.equal(getAcademicStatus(subjectList, grades), "PENDING");
});

test("all passing grades produce PASS and all failing grades produce FAIL", () => {
  assert.equal(getAcademicStatus(subjectList, gradesFor(10)), "PASS");
  assert.equal(getAcademicStatus(subjectList, gradesFor(9.99)), "FAIL");
});
