import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddStudentPage from "./pages/AddStudentPage";
import UpdateStudentPage from "./pages/UpdateStudentPage";
import StudentListPage from "./pages/StudentListPage";
import LogoutPage from "./pages/LogoutPage";
import './App.css'

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [students, setStudents] = useState([
    { rollno: "101", name: "Alice Johnson", section: "A" },
    { rollno: "102", name: "Bob Smith", section: "B" },
    { rollno: "103", name: "Charlie Lee", section: "C" },
  ]);

  const addStudent = (student) => setStudents([...students, student]);

  const deleteStudent = (rollno) =>
    setStudents(students.filter((s) => s.rollno !== rollno));

  const updateStudent = ({ rollno, name, section }) => {
    setStudents(
      students.map((s) =>
        s.rollno === rollno ? { ...s, name, section } : s
      )
    );
  };

  const handleLogout = () => setLoggedIn(false);

  
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard students={students} />} />
        <Route path="/add-student" element={<AddStudentPage addStudent={addStudent} />} />
        <Route
          path="/update-student"
          element={<UpdateStudentPage students={students} updateStudent={updateStudent} />}
        />
        <Route
          path="/students"
          element={<StudentListPage students={students} deleteStudent={deleteStudent} />}
        />
        <Route path="/logout" element={<LogoutPage onLogout={handleLogout} />} />
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
  );
}

export default App;
