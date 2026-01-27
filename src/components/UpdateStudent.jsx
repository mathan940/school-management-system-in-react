import { useState } from "react";

export default function UpdateStudent({ students, updateStudent }) {
  const [rollno, setRollno] = useState("");
  const [name, setName] = useState("");
  const [section, setSection] = useState("");

  const handleUpdate = () => {
    if (!rollno || !name || !section) return;
    updateStudent({ rollno, name, section });
    setRollno(""); setName(""); setSection("");
  };

  return (
    <div className="card">
      <h3>Update Student</h3>
      <input
        placeholder="Roll No"
        value={rollno}
        onChange={(e) => setRollno(e.target.value)}
      />
      <input
        placeholder="New Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="New Section"
        value={section}
        onChange={(e) => setSection(e.target.value)}
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
