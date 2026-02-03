import "../styles/StudentTable.css";

export default function StudentTable({ students, deleteStudent }) {
  return (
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
        {students.map(s => (
          <tr key={s.rollno}>
            <td>{s.rollno}</td>
            <td>{s.name}</td>
            <td>{s.section}</td>
            <td>
              <button
                onClick={() => deleteStudent && deleteStudent(s.rollno)}
                disabled={!deleteStudent}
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
