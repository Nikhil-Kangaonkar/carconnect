import "./SignIn.css";
import { Link } from "react-router-dom";
import AuthLayout from "../../../components/layouts/AuthLayout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validation
  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      alert("Email cannot be empty");
      return false;
    }

    if (!emailRegex.test(formData.email.trim())) {
      alert("Please enter a valid email");
      return false;
    }

    if (!formData.password.trim()) {
      alert("Password cannot be empty");
      return false;
    }

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters");
      return false;
    }

    return true;
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      email: formData.email.trim(),
      password: formData.password,
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        payload,
      );

      // Save data from backend
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userName", response.data.userName);
      localStorage.setItem("email", response.data.email);
      localStorage.setItem("role", response.data.role);
      window.dispatchEvent(new Event("carconnect-auth-change"));

      alert("Login successful");
      if (response.data.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/home");
      }
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message || "Invalid credentials");
      } else {
        alert("Server not reachable");
      }
    }
  };

  

  return (
    <AuthLayout>
      <div className="signin">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit" className="signIn-btn">
            Login
          </button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
