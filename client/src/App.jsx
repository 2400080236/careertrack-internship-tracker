
import { useState, useEffect } from "react";
import "./App.css";
import Auth from "./Auth";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/internships`;

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("careertrack_token") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("careertrack_user")) || null;
    } catch {
      return null;
    }
  });

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emptyForm = {
    company: "",
    role: "",
    location: "",
    status: "Applied",
    date: new Date().toISOString().split("T")[0],
  };

  const [form, setForm] = useState(emptyForm);

  const statuses = [
    "Applied",
    "Assessment",
    "Interview",
    "Selected",
    "Rejected",
  ];

  const handleLogin = (newToken, newUser) => {
    localStorage.setItem("careertrack_token", newToken);
    localStorage.setItem("careertrack_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("careertrack_token");
    localStorage.removeItem("careertrack_user");
    setToken("");
    setUser(null);
    setApplications([]);
    setError("");
  };

  const handleUnauthorized = () => {
    handleLogout();
    setError("Your session expired. Please login again.");
  };

  const formatApplication = (app) => ({
    ...app,
    id: app._id,
    date: app.appliedDate
      ? new Date(app.appliedDate).toISOString().split("T")[0]
      : "",
  });

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load applications");
      }

      setApplications(data.map(formatApplication));
    } catch (err) {
      setError(err.message || "Cannot connect to backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchApplications();
    }
  }, [token]);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || app.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const applicationData = {
      company: form.company,
      role: form.role,
      location: form.location,
      status: form.status,
      appliedDate: form.date,
    };

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(applicationData),
      });

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save application");
      }

      await fetchApplications();

      setForm(emptyForm);
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (app) => {
    setForm({
      company: app.company,
      role: app.role,
      location: app.location || "",
      status: app.status,
      date: app.date,
    });

    setEditingId(app.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete");
      }

      await fetchApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  const total = applications.length;

  const count = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          CareerTrack<span>.</span>
        </div>

        <p className="menu-label">WORKSPACE</p>
        <div className="menu-item active">▦ Dashboard</div>
        <div className="menu-item">▤ Applications</div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <strong>{user?.name || "Student"}</strong>
            <small>{user?.email || "Job Seeker"}</small>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome">CAREER MANAGEMENT</p>
            <h1>Dashboard</h1>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }}
          >
            + Add Application
          </button>
        </header>

        <section className="intro">
          <div>
            <h2>Your career journey starts here.</h2>
            <p>Track every opportunity and stay organized.</p>
          </div>
          <div className="intro-icon">✦</div>
        </section>

        {error && (
          <p style={{ color: "red", margin: "15px 0" }}>
            {error}
          </p>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{total}</h2>
            <small>All opportunities</small>
          </div>

          <div className="stat-card">
            <span>Applied</span>
            <h2>{count("Applied")}</h2>
            <small>Applications submitted</small>
          </div>

          <div className="stat-card">
            <span>Interviews</span>
            <h2>{count("Interview")}</h2>
            <small>Interview opportunities</small>
          </div>

          <div className="stat-card">
            <span>Selected</span>
            <h2>{count("Selected")}</h2>
            <small>Offers received</small>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Manage and track your internship applications.</p>
            </div>
          </div>

          <div className="toolbar">
            <input
              className="search-input"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>ROLE</th>
                  <th>LOCATION</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      Loading applications...
                    </td>
                  </tr>
                ) : filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      <div className="empty-icon">▤</div>
                      <strong>No applications found</strong>
                      <p>Add your first internship application to get started.</p>
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr key={app.id}>
                      <td><strong>{app.company}</strong></td>
                      <td>{app.role}</td>
                      <td>{app.location || "Not specified"}</td>
                      <td>{app.date}</td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="action-btn"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(app.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <form className="application-form" onSubmit={handleSubmit}>
              <h2>
                {editingId ? "Edit Application" : "Add New Application"}
              </h2>

              <label>Company Name</label>
              <input
                required
                placeholder="e.g. Amazon"
                value={form.company}
                onChange={(e) =>
                  setForm({ ...form, company: e.target.value })
                }
              />

              <label>Job Role</label>
              <input
                required
                placeholder="e.g. Software Developer Intern"
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              />

              <label>Location</label>
              <input
                placeholder="e.g. Bangalore"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
              />

              <label>Application Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />

              <label>Application Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId ? "Save Changes" : "Add Application"}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
