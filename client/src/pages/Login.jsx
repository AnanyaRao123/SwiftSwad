import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { adminLogin } from "../services/adminAuthService";
import "../styles/login.css";
import loginImage from "../assets/images/login-banner.jpg";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("user");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const user = localStorage.getItem("user");
    const admin = localStorage.getItem("admin");

    if (user) {
      navigate("/home");
    }

    if (admin) {
      navigate("/admin/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (role === "user") {
        const response = await loginUser(formData);

        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));

        alert(response.message);

        navigate("/home");
      } else {
        const response = await adminLogin(
          formData.email,
          formData.password
        );

        localStorage.setItem("adminToken", response.token);
        localStorage.setItem("admin", JSON.stringify(response.admin));

        alert(response.message);

        navigate("/admin/dashboard");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <img src={loginImage} alt="Food" />
      </div>

      <div className="login-right">

        <h1>SwiftSwad</h1>

        <h2>Welcome Back</h2>

        <p>Login to continue.</p>

        <div className="role-selector">

          <label>
            <input
              type="radio"
              value="user"
              checked={role === "user"}
              onChange={() => setRole("user")}
            />
            User
          </label>

          <label>
            <input
              type="radio"
              value="admin"
              checked={role === "admin"}
              onChange={() => setRole("admin")}
            />
            Admin
          </label>

        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        {role === "user" && (
          <p className="register-text">
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </p>
        )}

      </div>

    </div>
  );
}

export default Login;