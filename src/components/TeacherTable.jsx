export default function TeacherTable({ teachers, deleteTeacher }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Subject</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {teachers.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.name}</td>
            <td>{t.subject}</td>
            <td>
              <button
                onClick={() => deleteTeacher && deleteTeacher(t.id)}
                disabled={!deleteTeacher}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
