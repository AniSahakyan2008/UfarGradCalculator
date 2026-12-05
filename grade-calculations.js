export const MAX_GRADE = 20


  return (grade / MAX_GRADE) * 100;



  if (statuses.includes("fail")) {
    return "FAIL";
  }

  return statuses.includes("pending") ? "PENDING" : "PASS";
}
