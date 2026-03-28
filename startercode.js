let totalScore = 0;
let passedStudents = [];
let failedStudents = [];
let report = "";

const students = [
  { name: "Alice", marks: 80 },
  { name: "Bob", marks: 45 },
  { name: "Charlie", marks: 60 },


];
//students.push("")
console.log()
// const pupils = [
//   { name: "Samuel", marks: 80 },
//   { name: "Philip", marks: 45 },
//   { name: "Mark", marks: 60 },
// ];

processStudentsData();
//studentsarraycheck(pupils);

function processStudentsData() {
  studentsarraycheck(students);


}

function studentsarraycheck(students) {
  for (let i = 0; i < students.length; i++) {
    // console.log("Here I am")
    let student = students[i];

    let name = student.name;
    let marks = student.marks;

    totalScore += marks;
    // console.log(totalScore)
    if (marks >= 50) {
      passedStudents.push(name);
    } else {
      failedStudents.push(name);
    }

    report += name + " scored " + marks + "\n";
    
  }
  getaverageanddisplay(totalScore, passedStudents, failedStudents, report);
}

function getaverageanddisplay(total, pass, fail, report) {
  let average = total / students.length;

  report += "\nAverage Score: " + average + "\n";
  report += "Passed: " + pass.join(", ") + "\n";
  report += "Failed: " + fail.join(", ") + "\n";

  console.log(report);

  return {
    average: average,
    passed: pass,
    failed: fail,
    report: report,
  };
}
