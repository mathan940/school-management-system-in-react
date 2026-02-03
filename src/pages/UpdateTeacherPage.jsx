import UpdateTeacher from "../components/UpdateTeacher";

export default function UpdateTeacherPage({ teachers, updateTeacher }) {
  return <div className="page"><UpdateTeacher teachers={teachers} updateTeacher={updateTeacher} /></div>;
}
