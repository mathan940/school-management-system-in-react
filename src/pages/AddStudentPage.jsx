import AddStudent from "../components/AddStudent";

export default function AddStudentPage({ addStudent }) {
  return (
    <div className="page">
    
      <AddStudent addStudent={addStudent} />
    </div>
  );
}
