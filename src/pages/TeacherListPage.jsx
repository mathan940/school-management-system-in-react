import TeacherTable from "../components/TeacherTable";
import DeleteTeacher from "../components/DeleteTeacher";

export default function TeacherListPage({ teachers, deleteTeacher }) {
  return (
    <div className="page">
      <h2>Manage Teachers</h2>
      <DeleteTeacher deleteTeacher={deleteTeacher} />
      <TeacherTable teachers={teachers} deleteTeacher={deleteTeacher} />
    </div>
  );
}
