
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load students!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = { name, email, course };

      if (editId) {
        await axios.put(`${API_URL}/${editId}`, studentData);
        alert("Student updated successfully!");
      } else {
        await axios.post(API_URL, studentData);
        alert("Student added successfully!");
      }

      resetForm();
      fetchStudents();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong!");
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Student deleted successfully!");
      fetchStudents();

      if (editId === id) {
        resetForm();
      }
    } catch (error) {
      console.log(error);
      alert("Failed to delete student!");
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>StudentHub</span>
        </div>

        <p className="menu-label">MAIN MENU</p>
        <div className="nav-item active">▦ Dashboard</div>
        <div className="nav-item">♙ Students</div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Student Dashboard</h1>
            <p className="subtitle">
              Manage your students and their course details.
            </p>
          </div>
          <div className="admin-badge">A</div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">♙</div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <span>Registered students</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▤</div>
            <p>Courses</p>
            <h2>{new Set(students.map((s) => s.course)).size}</h2>
            <span>Unique courses</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Active Records</p>
            <h2>{students.length}</h2>
            <span>Available records</span>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel">
            <div className="panel-heading">
              <div>
                <h2>{editId ? "Edit Student" : "Add New Student"}</h2>
                <p>Enter student information below.</p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Course</label>
              <input
                type="text"
                placeholder="Enter course name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />

              <button className="primary-btn" type="submit">
                {editId ? "✓ Update Student" : "+ Add Student"}
              </button>

              {editId && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          <div className="panel students-panel">
            <div className="panel-heading">
              <div>
                <h2>Student Records</h2>
                <p>View and manage all registered students.</p>
              </div>
              <span className="record-count">{students.length} Total</span>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by name, email or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>EMAIL</th>
                    <th>COURSE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="empty-state">
                        Loading students...
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="empty-state">
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student._id}>
                        <td>
                          <div className="student-info">
                            <div className="student-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <strong>{student.name}</strong>
                          </div>
                        </td>
                        <td>{student.email}</td>
                        <td>
                          <span className="course-badge">
                            {student.course}
                          </span>
                        </td>
                        <td>
                          <div className="actions">
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(student)}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(student._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <footer className="footer">
          StudentHub © 2026 | Built with MERN Stack
        </footer>
      </main>
    </div>
  );
}

export default App;
