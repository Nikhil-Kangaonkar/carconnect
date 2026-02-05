import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../../../components/layouts/AuthLayout";

const Register = () => {

  const navigate=useNavigate();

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

    if (!formData.userName.trim()) {
      alert("User Name is required");
      return false;
    }

    if (!formData.email.trim()) {
      alert("Email is required");
      return false;
    }

    if (!emailRegex.test(formData.email.trim())) {
      alert("Please enter a valid email address");
      return false;
    }

    if (!formData.mobileNumber.trim()) {
      alert("Mobile number cannot be empty");
      return false;
    }

    if (!mobileRegex.test(formData.mobileNumber.trim())) {
      alert("Mobile number must be 10 digits");
      return false;
    }

    if (!formData.password) {
      alert("Password is required");
      return false;
    }

    if (!passwordRegex.test(formData.password)) {
      alert(
        "Password must be at least 8 characters, include 1 uppercase letter, 1 number, and 1 special character",
      );
      return false;
    }

    if (!formData.confirmPassword) {
      alert("Please confirm your password");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return false;
    }

    return true; // All validations passed
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!validate(formData)) return;

    const finalData = {
      userName: formData.userName.trim(),
      email: formData.email.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      password: formData.password,
    };

    console.log("Register Data:", finalData);
    alert("Registration completed successfully. Please sign in to continue.");
    navigate("/login")
  };

  return (
    <AuthLayout>
      <div className="register">
        <h1>Register</h1>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="userName"
            placeholder="User Name"
            value={formData.userName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="mobileNumber"
            placeholder="Mobile Number"
            value={formData.mobileNumber}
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

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="signUp-btn"
            disabled={
              !formData.userName ||
              !formData.email ||
              !formData.mobileNumber ||
              !formData.password ||
              !formData.confirmPassword
            }
          >
            Sign Up
          </button>
        </form>
        <p>
          Already have an account ?{" "}
          <Link to="/" className="Login">
            {" "}
            Login{" "}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
