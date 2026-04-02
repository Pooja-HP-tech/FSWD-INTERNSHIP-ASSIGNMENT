import React, { useState } from "react";

function App() {

  const [students, setStudents] = useState([
    { name: "Rahul", marks: [80, 75, 90] },
    { name: "Anita", marks: [70, 85, 88] },
    { name: "Ravi", marks: [60, 65, 72] }
  ]);

  const [name, setName] = useState("");
  const [m1, setM1] = useState("");
  const [m2, setM2] = useState("");
  const [m3, setM3] = useState("");

  const getAverage = (marks) => {
    const sum = marks.reduce((a, b) => a + b, 0);
    return (sum / marks.length).toFixed(2);
  };

  const getGrade = (avg) => {
    if (avg >= 90) return "A";
    if (avg >= 75) return "B";
    if (avg >= 60) return "C";
    return "D";
  };

  const addStudent = () => {
    const newStudent = {
      name: name,
      marks: [Number(m1), Number(m2), Number(m3)]
    };

    setStudents([...students, newStudent]);

    setName("");
    setM1("");
    setM2("");
    setM3("");
  };

  const deleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>
      <h3>Total Students: {students.length}</h3>

      <div className="form">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Marks 1"
          value={m1}
          onChange={(e) => setM1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Marks 2"
          value={m2}
          onChange={(e) => setM2(e.target.value)}
        />

        <input
          type="number"
          placeholder="Marks 3"
          value={m3}
          onChange={(e) => setM3(e.target.value)}
        />

        <button onClick={addStudent}>Add Student</button>
      </div>

      {students.map((student, index) => {
        const avg = getAverage(student.marks);

        return (
          <div className="card" key={index}>
            <h2>{student.name}</h2>
            <p>Marks: {student.marks.join(", ")}</p>
            <p>Average: {avg}</p>
            <p>Grade: {getGrade(avg)}</p>

            <button onClick={() => deleteStudent(index)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
}

export default App;