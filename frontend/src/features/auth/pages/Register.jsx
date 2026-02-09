import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../../../components/layouts/AuthLayout";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = (formData) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    const mobileRegex = /^\d{10}$/;

    if (!formData.userName.trim()) return alert("User Name is required");
    if (!emailRegex.test(formData.email)) return alert("Invalid email");
    if (!mobileRegex.test(formData.mobileNumber))
      return alert("Invalid mobile number");
    if (!passwordRegex.test(formData.password)) return alert("Weak password");
    if (formData.password !== formData.confirmPassword)
      return alert("Passwords do not match");

    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validate(formData)) return;

    const payload = {
      userName: formData.userName.trim(),
      email: formData.email.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      password: formData.password,
    };

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:8080/api/auth/register", payload);

      alert(response.data.message || "Registration successful");
      navigate("/login");
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message || "Registration failed");
      } else {
        alert("Server not reachable");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="register">
        <h1>Register</h1>

        <form onSubmit={handleRegister}>
          <input
            name="userName"
            placeholder="User Name"
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <input
            name="mobileNumber"
            placeholder="Mobile Number"
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
          />

          <button type="submit" disabled={loading} className="signUp-btn">
            {loading ? "Registering..." : "Sign Up"}
          </button>

        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
