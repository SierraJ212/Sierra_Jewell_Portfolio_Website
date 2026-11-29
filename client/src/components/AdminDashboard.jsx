import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <h2>Admin Dashboard</h2>
      <p>Choose what you want to manage.</p>
      <div className="dashboard-grid">
        <Link className="dashboard-card" to="/admin/users">Users</Link>
        <Link className="dashboard-card" to="/admin/projects">Projects</Link>
        <Link className="dashboard-card" to="/admin/services">Services</Link>
        <Link className="dashboard-card" to="/admin/references">References</Link>
      </div>
    </div>
  );
}