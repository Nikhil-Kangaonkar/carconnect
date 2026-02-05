import "./SignIn.css";
import { Link } from "react-router-dom";
import AuthLayout from "../../../components/layouts/AuthLayout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      alert("Email cannot be empty");
      return false;
    }

    if (!emailRegex.test(email.trim())) {
      alert("Please enter a valid email address");
      return false;
    }

    if (!password.trim()) {
      alert("Password cannot be empty");
      return false;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long");
      return false;
    }

    return true;
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validate()) return;

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("token", "fake-jwt-token");
    localStorage.setItem("role", "user");

    alert("Login successful");
    navigate("/home");
  };

  return (
    <AuthLayout>
      <div className="signin">
        <h1>Sign In</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="signIn-btn"
            disabled={!email || !password}
          >
            Sign In
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register" className="Register">
            Register
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
