import "../styles/StudentTable.css";

export default function StudentTable({ students, deleteStudent }) {
  if (students.length === 0) return <p className="empty">No students added yet</p>;

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Section</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.rollno}</td>
              <td>{s.name}</td>
              <td>{s.section}</td>
              <td>
                <button onClick={() => deleteStudent(s.rollno)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
