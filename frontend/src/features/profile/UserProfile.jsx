import { useState } from "react";
import "./UserProfile.css";

const UserProfile = () => {
  const [user, setUser] = useState({
    name: "User",
    email: "user@example.com",
    mobile: "+91 9876543210",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert("Profile updated successfully!");
  };

  return (
    <div className="user-profile">
      <h2 className="user-profile__title">My Profile</h2>

      <div className="user-profile__card">
        <h3 className="user-profile__section-title">Profile Information</h3>

        <form className="user-profile__form" onSubmit={handleProfileSubmit}>
          <div className="user-profile__field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleProfileChange}
              required
            />
          </div>

          <div className="user-profile__field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleProfileChange}
              required
            />
          </div>

          <div className="user-profile__field">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={user.mobile}
              onChange={handleProfileChange}
              placeholder="+91 9876543210"
              required
            />
          </div>

          <button type="submit" className="user-profile__btn user-profile__btn--save">
            Save Changes
          </button>
        </form>
      </div>

      <div className="user-profile__logout">
        <button
          className="user-profile__btn user-profile__btn--logout"
          onClick={() => alert("Logged out!")}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
