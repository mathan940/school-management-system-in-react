import { useState } from "react";

export default function AddTeacher({ addTeacher }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!id || !name || !subject) return;
    addTeacher({ id, name, subject });
    setId(""); setName(""); setSubject("");
  };

  return (
    <div className="card">
      <h3>Add Teacher</h3>
      <form onSubmit={handleSubmit} className="form">
        <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Teacher ID" />
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Teacher Name" />
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
        <button type="submit">Add Teacher</button>
      </form>
    </div>
  );
}
