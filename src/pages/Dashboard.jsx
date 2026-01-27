import StudentCount from "../components/StudentCount";

export default function Dashboard({ students }) {
  return (
    <div className="page">
      <h2>Student List</h2>
      <StudentCount students={students} />
    </div>
  );
}
