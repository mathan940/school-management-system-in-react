import "../styles/Home.css";
import StudentImg from "../assets/Student-Management-System-1024x538.png"; 

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <div className="home-image">
          <img
            src={StudentImg} 
            alt="Education Illustration"
          />
        </div>

        <div className="home-text">
          <h2>About This Project</h2>
          <p>
            Welcome to the Student Management System! This project helps you manage students efficiently.
          </p>

          <div className="features">
            <div className="feature-card">
              <h3>Add Student</h3>
              <p>Add new students with name, section, and roll number.</p>
            </div>
            <div className="feature-card">
              <h3>Dashboard</h3>
              <p>View a dashboard showing the total number of students.</p>
            </div>
            <div className="feature-card">
              <h3>Manage Students</h3>
              <p>View all students, edit or delete their information easily.</p>
            </div>
            <div className="feature-card">
              <h3>Easy Navigation</h3>
              <p>Use the modern navbar to switch between pages smoothly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
