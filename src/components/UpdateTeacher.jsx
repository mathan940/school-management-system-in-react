import { useState } from "react";

export default function UpdateTeacher({ updateTeacher }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (!id || !name || !subject) return;
    updateTeacher({ id, name, subject });
    setId("");
    setName("");
    setSubject("");
  };

  return (
    <div className="card">
      <h3>Update Teacher</h3>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Teacher ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input
          placeholder="New Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="New Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <button type="submit">Update Teacher</button>
      </form>
    </div>
  );
}
