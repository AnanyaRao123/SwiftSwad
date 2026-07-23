import { Link } from "react-router-dom";
import "../styles/login.css";
import loginImage from "../assets/images/login-banner.jpg";
function Login() {
  return (
    <div className="login-container">

      <div className="login-left">
        <img
          src={loginImage}
          alt="Food"
        />
      </div>

      <div className="login-right">

        <h1>SwiftSwad</h1>
        <h2>Welcome Back</h2>
        <p>Login to continue ordering delicious food.</p>

        <form>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="register-text">
          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;