import UpdateStudent from "../components/UpdateStudent";

export default function UpdateStudentPage({ students, updateStudent }) {
  return (
    <div className="page">
      <UpdateStudent students={students} updateStudent={updateStudent} />
    </div>
  );
}
