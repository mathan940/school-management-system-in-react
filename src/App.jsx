import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css'
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";


import AddStudentPage from "./pages/AddStudentPage";
import UpdateStudentPage from "./pages/UpdateStudentPage";
import StudentListPage from "./pages/StudentListPage";


import AddTeacherPage from "./pages/AddTeacherPage";
import UpdateTeacherPage from "./pages/UpdateTeacherPage";
import TeacherListPage from "./pages/TeacherListPage";
import TeacherListViewPage from "./pages/TeacherListViewPage"; // new


import FeesStructurePage from "./pages/FeesStructurePage";
import StudentFeesPage from "./pages/StudentFeesPage";
import LogoutPage from "./pages/LogoutPage";

function App() {
  const [role, setRole] = useState(null);
const [students, setStudents] = useState([
  { rollno: "101", name: "Arjun", section: "A", feesPaid: true },
  { rollno: "102", name: "Priya", section: "B", feesPaid: false },
  { rollno: "103", name: "Karthik", section: "A", feesPaid: false },
  { rollno: "104", name: "Ananya", section: "C", feesPaid: true },
  { rollno: "105", name: "Rohit", section: "B", feesPaid: true },
  { rollno: "106", name: "Sneha", section: "A", feesPaid: false },
  { rollno: "107", name: "Vikram", section: "C", feesPaid: true },
  { rollno: "108", name: "Isha", section: "B", feesPaid: false },
  { rollno: "109", name: "Manoj", section: "A", feesPaid: true },
  { rollno: "110", name: "Divya", section: "C", feesPaid: false },
  { rollno: "111", name: "Rahul", section: "B", feesPaid: true },
  { rollno: "112", name: "Nisha", section: "A", feesPaid: true },
  { rollno: "113", name: "Siddharth", section: "C", feesPaid: false },
  { rollno: "114", name: "Meena", section: "B", feesPaid: true },
  { rollno: "115", name: "Ajay", section: "A", feesPaid: false },
  { rollno: "116", name: "Rekha", section: "C", feesPaid: true },
  { rollno: "117", name: "Kiran", section: "B", feesPaid: true },
  { rollno: "118", name: "Tanya", section: "A", feesPaid: false },
  { rollno: "119", name: "Ramesh", section: "C", feesPaid: true },
  { rollno: "120", name: "Anil", section: "B", feesPaid: false },
  { rollno: "121", name: "Pooja", section: "A", feesPaid: true },
  { rollno: "122", name: "Vikas", section: "C", feesPaid: false },
  { rollno: "123", name: "Sonali", section: "B", feesPaid: true },
  { rollno: "124", name: "Deepak", section: "A", feesPaid: false },
  { rollno: "125", name: "Ritu", section: "C", feesPaid: true },
  { rollno: "126", name: "Saurabh", section: "B", feesPaid: true },
  { rollno: "127", name: "Priyanka", section: "A", feesPaid: false },
  { rollno: "128", name: "Rahul", section: "C", feesPaid: true },
  { rollno: "129", name: "Naveen", section: "B", feesPaid: false },
  { rollno: "130", name: "Anita", section: "A", feesPaid: true },
]);

const [teachers, setTeachers] = useState([
  { id: "T01", name: "Mr. Ravi", subject: "Maths" },
  { id: "T02", name: "Ms. Anitha", subject: "Science" },
  { id: "T03", name: "Mr. Suresh", subject: "English" },
  { id: "T04", name: "Ms. Rekha", subject: "History" },
  { id: "T05", name: "Mr. Ajay", subject: "Geography" },
  { id: "T06", name: "Ms. Priya", subject: "Physics" },
  { id: "T07", name: "Mr. Manoj", subject: "Chemistry" },
  { id: "T08", name: "Ms. Anjali", subject: "Biology" },
  { id: "T09", name: "Mr. Ramesh", subject: "Maths" },
  { id: "T10", name: "Ms. Tanya", subject: "Computer Science" },
  { id: "T11", name: "Mr. Kiran", subject: "English" },
  { id: "T12", name: "Ms. Meena", subject: "Economics" },
  { id: "T13", name: "Mr. Deepak", subject: "Political Science" },
]);


  const addStudent = (student) =>
    setStudents(prev => [...prev, { ...student, feesPaid: false }]);

  const deleteStudent = (rollno) =>
    setStudents(prev => prev.filter(s => s.rollno !== rollno));

  const updateStudent = ({ rollno, name, section }) =>
    setStudents(prev =>
      prev.map(s => s.rollno === rollno ? { ...s, name, section } : s)
    );

  const updateFeesStatus = (rollno) =>
    setStudents(prev =>
      prev.map(s => s.rollno === rollno ? { ...s, feesPaid: true } : s)
    );

  
  const addTeacher = (teacher) =>
    setTeachers(prev => [...prev, teacher]);

  const deleteTeacher = (id) =>
    setTeachers(prev => prev.filter(t => t.id !== id));

  const updateTeacher = ({ id, name, subject }) =>
    setTeachers(prev =>
      prev.map(t => t.id === id ? { ...t, name, subject } : t)
    );

  return (
    <Router>
      {role && <Navbar role={role} />}

      <Routes>
      
        {!role && <Route path="/" element={<Login onLogin={setRole} />} />}

        {role && (
          <>
           
            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard students={students} />} />

            <Route
              path="/students"
              element={
                <StudentListPage
                  students={students}
                  deleteStudent={role === "admin" ? deleteStudent : null}
                />
              }
            />

            <Route
              path="/teachers"
              element={
                <TeacherListPage
                  teachers={teachers}
                  deleteTeacher={role === "admin" ? deleteTeacher : null}
                />
              }
            />

           
            <Route
              path="/teacher-list-view"
              element={<TeacherListViewPage teachers={teachers} />}
            />

            <Route path="/fees-structure" element={<FeesStructurePage />} />

            <Route
              path="/student-fees"
              element={
                <StudentFeesPage
                  students={students}
                  updateFeesStatus={role === "admin" ? updateFeesStatus : null}
                />
              }
            />

            {role === "admin" && (
              <>
                <Route path="/add-student" element={<AddStudentPage addStudent={addStudent} />} />
                <Route path="/update-student" element={<UpdateStudentPage updateStudent={updateStudent} />} />
                <Route path="/add-teacher" element={<AddTeacherPage addTeacher={addTeacher} />} />
                <Route path="/update-teacher" element={<UpdateTeacherPage updateTeacher={updateTeacher} />} />
              </>
            )}

            <Route path="/logout" element={<LogoutPage onLogout={() => setRole(null)} />} />
          </>
        )}

        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
