import { useState } from "react";

export default function DeleteTeacher({ deleteTeacher }) {
  const [id, setId] = useState("");

  const handleDelete = () => {
    if (!id) return;
    if (deleteTeacher) {
      deleteTeacher(id);
      setId("");
    } else {
      alert("You do not have permission to delete teachers.");
    }
  };

  return (
    <div className="delete-row">
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Teacher ID to delete"
      />
      <button onClick={handleDelete} disabled={!deleteTeacher}>
        Delete
      </button>
    </div>
  );
}
