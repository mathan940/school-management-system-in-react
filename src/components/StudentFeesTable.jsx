export default function StudentFeesTable({ students, updateFeesStatus }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Section</th>
            <th>Fees Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.rollno}>
              <td>{s.rollno}</td>
              <td>{s.name}</td>
              <td>{s.section}</td>
              <td>
                {s.feesPaid ? "✅ Paid" : "❌ Not Paid"}
              </td>
              <td>
                {!s.feesPaid && (
                  <button onClick={() => updateFeesStatus(s.rollno)}>
                    Mark as Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
