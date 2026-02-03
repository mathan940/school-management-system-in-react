import StudentFeesTable from "../components/StudentFeesTable";

export default function StudentFeesPage({ students, updateFeesStatus }) {
  return (
    <div className="page">
      <h2>Student Fees Status</h2>
      <StudentFeesTable
        students={students}
        updateFeesStatus={updateFeesStatus}
      />
    </div>
  );
}
