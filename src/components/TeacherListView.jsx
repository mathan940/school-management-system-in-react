import "../styles/StudentCount.css"; // reuse same table styling

export default function TeacherListView({ teachers }) {
  if (!teachers || teachers.length === 0)
    return <p className="empty">No teachers added yet</p>;

  return (
    <div className="card">
      <h3>Teacher List</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t, i) => (
              <tr key={i}>
                <td>{t.id}</td>
                <td>{t.name}</td>
                <td>{t.subject}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
