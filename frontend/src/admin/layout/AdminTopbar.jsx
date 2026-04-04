import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import "./AdminTopbar.css";

const AdminTopbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("carconnect-auth-change"));
    navigate("/login", { replace: true });
  };

  return (
    <header className="admin-topbar">
      <h1 className="admin-title">Admin Dashboard</h1>

      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </header>
  );
};

export default AdminTopbar;
