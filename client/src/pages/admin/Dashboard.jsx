import { Link, useNavigate } from "react-router-dom";
import "../../styles/adminDashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("admin") || "null");
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");

    navigate("/admin/login");
  };

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>SwiftSwad</h2>

        <Link to="/admin/dashboard">🏠 Dashboard</Link>

        <Link to="/admin/foods">🍔 Food Management</Link>

        <Link to="/admin/orders">📦 Orders</Link>

        <Link to="/admin/users">👥 Users</Link>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="content">

        <h1>Welcome, {admin?.name || "Administrator"} 👋</h1>

        <p>
          Manage your SwiftSwad application from the dashboard.
        </p>

        <div className="cards">

          <Link to="/admin/foods" className="card">
            <h2>🍔</h2>
            <h3>Food Management</h3>
            <p>Add, Edit and Delete Foods</p>
          </Link>

          <Link to="/admin/orders" className="card">
            <h2>📦</h2>
            <h3>Orders</h3>
            <p>View and Update Customer Orders</p>
          </Link>

          <Link to="/admin/users" className="card">
            <h2>👥</h2>
            <h3>Users</h3>
            <p>View Registered Users</p>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;