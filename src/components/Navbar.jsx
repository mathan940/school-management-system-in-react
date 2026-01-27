import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Management</h2>
      <ul>
        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/add-student">Add Student</NavLink></li>
         <li><NavLink to="/update-student">Update Student</NavLink></li>
        <li><NavLink to="/students">Student List</NavLink></li>
        <li><NavLink to="/logout">Logout</NavLink></li>
      </ul>
    </nav>
  );
}
