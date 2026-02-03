import TeacherListView from "../components/TeacherListView";

export default function TeacherListViewPage({ teachers }) {
  return (
    <div className="page">
      <TeacherListView teachers={teachers} />
    </div>
  );
}
