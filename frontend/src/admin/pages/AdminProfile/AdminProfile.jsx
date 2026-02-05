import { useState } from "react";
import "./AdminProfile.css";

const AdminProfile = () => {
  // Simulated admin data
  const [admin, setAdmin] = useState({
    name: "Admin User",
    email: "admin@example.com",
    mobile: "+91 9876543210",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setAdmin((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    // Call backend API to save profile changes
    alert("Profile updated successfully!");
  };

  return (
    <div className="admin-profile">
      <h2>Admin Profile</h2>

      <div className="profile-section">
        <h3>Profile Info</h3>
        <form onSubmit={handleProfileSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={admin.name}
              onChange={handleProfileChange}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={admin.email}
              onChange={handleProfileChange}
              required
            />
          </label>
          <label>
            Mobile Number
            <input
              type="tel"
              name="mobile"
              value={admin.mobile}
              onChange={handleProfileChange}
              placeholder="+91 9876543210"
              required
            />
          </label>

          <button type="submit" className="btn save">Save Changes</button>
        </form>
      </div>

      <div className="logout-section">
        <button className="btn logout" onClick={() => alert("Logged out!")}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminProfile;
