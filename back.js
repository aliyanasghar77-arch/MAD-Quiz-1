const express = require("express");
const app = express();

app.get("/attendance", (req, res) => {
  const students = [
    { studentId: "8651", name: "Aliyan Asghar", status: "Present" },
    { studentId: "8774", name: "Moez Khan", status: "Absent" },
  ];

  const randomStudent = students[Math.floor(Math.random() * students.length)];

  res.json({ studentId: randomStudent.studentId });
});

app.listen(3000, () => {
  console.log("Attendance server running on http://localhost:3000");
});
