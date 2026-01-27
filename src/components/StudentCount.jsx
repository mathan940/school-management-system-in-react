import "../styles/StudentCount.css";

export default function StudentCount({ students }) {
  if (students.length === 0)
    return <p className="empty">No students added yet</p>;

  return (
    <div className="card">
      <h3>Total Students</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Section</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{s.rollno}</td>
                <td>{s.name}</td>
                <td>{s.section}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
