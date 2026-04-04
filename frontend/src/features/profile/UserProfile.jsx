import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserProfile.css";

const UserProfile = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState({
    userName: "",
    email: "",
    mobileNumber: "",
  });

  const [error, setError] = useState("");

  // ✅ Fetch logged-in user from backend
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(response.data);
      } catch (err) {
        console.error(err);

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          window.dispatchEvent(new Event("carconnect-auth-change"));
          navigate("/login");
        } else {
          setError("Failed to load profile");
        }
      }
    };

    fetchProfile();
  }, [token, navigate]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("carconnect-auth-change"));
    navigate("/login");
  };

  return (
    <div className="user-profile">
      <h2 className="user-profile__title">My Profile</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="user-profile__card">
        <h3 className="user-profile__section-title">
          Profile Information
        </h3>

        <div className="user-profile__form">
          <div className="user-profile__field">
            <label>Name</label>
            <input
              type="text"
              name="userName"
              value={user.userName}
              onChange={handleProfileChange}
              disabled
            />
          </div>

          <div className="user-profile__field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              disabled
            />
          </div>

          <div className="user-profile__field">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobileNumber"
              value={user.mobileNumber}
              disabled
            />
          </div>
        </div>
      </div>

      <div className="user-profile__logout">
        <button
          className="user-profile__btn user-profile__btn--logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
