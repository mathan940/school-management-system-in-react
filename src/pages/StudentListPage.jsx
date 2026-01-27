import StudentTable from "../components/StudentTable";
import DeleteStudent from "../components/DeleteStudent";

export default function StudentListPage({ students, deleteStudent }) {
  return (
    <div className="page">
      <h2> Delete Student </h2>
      <DeleteStudent deleteStudent={deleteStudent} />
      <StudentTable students={students} deleteStudent={deleteStudent} />
    </div>
  );
}
