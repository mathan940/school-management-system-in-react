import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ role }) {
  const [showStudentMenu, setShowStudentMenu] = useState(false);
  const [showTeacherMenu, setShowTeacherMenu] = useState(false);

  return (
    <nav className="navbar">
      <h2>School Management</h2>

      <ul className="nav-links">
        {/* COMMON LINKS */}
        <li>
          <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
            Student List
          </NavLink>
        </li>

        <li>
          <NavLink to="/teacher-list-view" className={({ isActive }) => isActive ? "active" : ""}>
            Teacher List
          </NavLink>
        </li>

        <li>
          <NavLink to="/fees-structure" className={({ isActive }) => isActive ? "active" : ""}>
            Fees
          </NavLink>
        </li>

        <li>
          <NavLink to="/student-fees" className={({ isActive }) => isActive ? "active" : ""}>
            Student Fees
          </NavLink>
        </li>

        {/* ADMIN ONLY: STUDENT MANAGEMENT */}
        {role === "admin" && (
          <>
            <li onClick={() => setShowStudentMenu(!showStudentMenu)} style={{ cursor: "pointer" }}>
              Student Management
              {showStudentMenu && (
                <ul className="submenu">
                  <li><NavLink to="/add-student">Add Student</NavLink></li>
                  <li><NavLink to="/update-student">Update Student</NavLink></li>
                  <li><NavLink to="/students">Delete Student</NavLink></li>
                </ul>
              )}
            </li>

            <li onClick={() => setShowTeacherMenu(!showTeacherMenu)} style={{ cursor: "pointer" }}>
              Teacher Management
              {showTeacherMenu && (
                <ul className="submenu">
                  <li><NavLink to="/add-teacher">Add Teacher</NavLink></li>
                  <li><NavLink to="/update-teacher">Update Teacher</NavLink></li>
                  <li><NavLink to="/teachers">Delete Teacher</NavLink></li>
                </ul>
              )}
            </li>
          </>
        )}

        <li><NavLink to="/logout">Logout</NavLink></li>
      </ul>
    </nav>
  );
}
