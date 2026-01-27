import { useState } from "react";
import "../styles/AddStudent.css";

export default function AddStudent({ addStudent }) {
  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [rollno, setRollno] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !section || !rollno) return;
    addStudent({ name, section, rollno });
    setName(""); setSection(""); setRollno("");
  };

  return (
    <div className="card">
      <h3>Add Student</h3>
      <form onSubmit={handleSubmit} className="form">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student Name" />
        <input value={section} onChange={(e) => setSection(e.target.value)} placeholder="Section" />
        <input value={rollno} onChange={(e) => setRollno(e.target.value)} placeholder="Roll No" />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
