console.log("🚀 Program Started");

// Student Manager
let students = [
  { name: "Aishwarya", marks: [95, 90, 98] },
  { name: "Ayra", marks: [70, 75, 80] },
  { name: "Sneha", marks: [85, 82, 76] }
];

function calculateAverage(marks) {
  let sum = 0;
  for (let i = 0; i < marks.length; i++) {
    sum += marks[i];
  }
  return (sum / marks.length).toFixed(2);
}

function displayStudents() {
  console.log("📊 Student Details:\n");

  students.forEach(student => {
    let avg = calculateAverage(student.marks);
    console.log(`Name: ${student.name}`);
    console.log(`Marks: ${student.marks.join(", ")}`);
    console.log(`Average: ${avg}`);
    console.log("------------------------");
  });
}

function findTopper() {
  let topper = students[0];
  let highestAvg = calculateAverage(topper.marks);

  students.forEach(student => {
    let avg = calculateAverage(student.marks);
    if (avg > highestAvg) {
      highestAvg = avg;
      topper = student;
    }
  });

  console.log("🏆 Topper:");
  console.log(`Name: ${topper.name}`);
  console.log(`Average: ${highestAvg}`);
}

displayStudents();
findTopper();