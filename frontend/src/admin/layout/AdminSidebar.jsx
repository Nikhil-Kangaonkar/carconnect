import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCar,
  FaCheckCircle,
  FaUsers,
  FaUserShield,
} from "react-icons/fa";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <aside className="admin-sidebar">
      <h2>Admin Panel</h2>

      <NavLink to="/admin/dashboard" className={linkClass}>
        <FaTachometerAlt />
        <span>Dashboard</span>
      </NavLink>

      <NavLink to="/admin/approvals" className={linkClass}>
        <FaCheckCircle />
        <span>Car Approvals</span>
      </NavLink>

      <NavLink to="/admin/cars" className={linkClass}>
        <FaCar />
        <span>Car Management</span>
      </NavLink>

      <NavLink to="/admin/users" className={linkClass}>
        <FaUsers />
        <span>Users</span>
      </NavLink>

      <NavLink to="/admin/profile" className={linkClass}>
        <FaUserShield />
        <span>Profile</span>
      </NavLink>
    </aside>
  );
};

export default AdminSidebar;
