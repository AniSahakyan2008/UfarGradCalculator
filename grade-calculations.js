export const MAX_GRADE = 20;
export const PASSING_GRADE = 10;

export function calculateSubjectPercentage(grade) {
  if (!Number.isFinite(grade) || grade < 0 || grade > MAX_GRADE) {
    return null;
  }

  return (grade / MAX_GRADE) * 100;
}

export function calculateWeightedAverage(items) {
  const validItems = items.filter(item =>
    Number.isFinite(item.value) && Number.isFinite(item.weight) && item.weight > 0);

  if (validItems.length === 0) {
    return null;
  }

  
  if (statuses.includes("fail")) {
    return "FAIL";
  }

  return statuses.includes("pending") ? "PENDING" : "PASS";
}
