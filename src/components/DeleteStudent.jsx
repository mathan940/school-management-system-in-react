import { useState } from "react";
import "../styles/DeleteStudent.css";

export default function DeleteStudent({ deleteStudent }) {
  const [rollno, setRollno] = useState("");

  const handleDelete = () => {
    if (!rollno || !deleteStudent) return;
    deleteStudent(rollno);
    setRollno("");
  };

  return (
    <div className="card delete-row">
      <input
        placeholder="Enter Roll No to Delete"
        value={rollno}
        onChange={(e) => setRollno(e.target.value)}
      />
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
