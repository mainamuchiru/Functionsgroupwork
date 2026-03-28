function processStudentsData(students) {
  let totalScore = 0;
  let passedStudents = [];
  let failedStudents = [];
  let report = "";

  for (let i = 0; i < students.length; i++) {
    let student = students[i];

    let name = student.name;
    let marks = student.marks;

    totalScore += marks;

    if (marks >= 50) {
      passedStudents.push(name);
    } else {
      failedStudents.push(name);
    }

    report += name + " scored " + marks + "\n";
  }

  let average = totalScore / students.length;

  report += "\nAverage Score: " + average + "\n";
  report += "Passed: " + passedStudents.join(", ") + "\n";
  report += "Failed: " + failedStudents.join(", ") + "\n";

  console.log(report);

  return {
    average: average,
    passed: passedStudents,
    failed: failedStudents,
    report: report
  };
}

const students = [
  { name: "Alice", marks: 80 },
  { name: "Bob", marks: 45 },
  { name: "Charlie", marks: 60 }
];

processStudentsData(students);


