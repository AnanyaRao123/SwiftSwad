import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>SwiftSwad Admin Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>

        <Link to="/admin/foods">
          <button style={{width:"100%",padding:"20px"}}>
            🍔 Manage Foods
          </button>
        </Link>

        <Link to="/admin/orders">
          <button style={{width:"100%",padding:"20px"}}>
            📦 Manage Orders
          </button>
        </Link>

        <Link to="/admin/users">
          <button style={{width:"100%",padding:"20px"}}>
            👥 Users
          </button>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;