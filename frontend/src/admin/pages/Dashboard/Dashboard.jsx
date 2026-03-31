import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaUsers,
  FaCar,
  FaClipboardCheck,
  FaCarSide,
  FaMoneyBillWave,
} from "react-icons/fa";
import "./Dashboard.css";

const API_BASE = "http://localhost:8080";

const Dashboard = () => {
  const navigate = useNavigate();
  const [pendingCars, setPendingCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const fetchPending = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/api/admin/cars/pending`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPendingCars(res.data || []);
      } catch (err) {
        console.error("Failed to load pending approvals", err);
        setPendingCars([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPending();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get(`${API_BASE}/api/admin/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        // Count by using length (requested).
        setUserCount((res.data || []).length);
      } catch (err) {
        console.error("Failed to load users count", err);
        setUserCount(0);
      }
    };
    fetchUsers();
  }, []);

  const pendingCount = pendingCars.length;

  const stats = useMemo(
    () => [
      {
        id: 1,
        icon: <FaUsers />,
        value: userCount,
        label: "Total Users (Role=USER)",
        type: "info",
      },
      {
        id: 2,
        icon: <FaUsers />,
        value: userCount,
        label: "Logged-in Users",
        type: "success",
      },
      { id: 3, icon: <FaUsers />, value: 0, label: "Blocked Users", type: "danger" },
      { id: 4, icon: <FaCar />, value: 58, label: "Total Cars", type: "info" },
      { id: 5, icon: <FaCarSide />, value: 24, label: "Cars Rented", type: "success" },
      {
        id: 6,
        icon: <FaMoneyBillWave />,
        value: "$12,540",
        label: "Revenue",
        type: "success",
      },
      {
        id: 7,
        icon: <FaClipboardCheck />,
        value: pendingCount,
        label: "Pending Approvals",
        type: "danger",
      },
    ],
    [pendingCount, userCount]
  );

  const limited = useMemo(() => pendingCars.slice(0, 3), [pendingCars]);

  return (
    <div className="dashboard-page">
      {/* Stats Cards */}
      <div className="dashboard">
        {stats.map((stat) => (
          <div key={stat.id} className={`stat-card ${stat.type}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pending Approvals Section */}
      <div className="dashboard-section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Pending Approvals</h2>
          <button className="btn view" onClick={() => navigate("/admin/approvals")}>
            View all
          </button>
        </div>

        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : limited.length === 0 ? (
          <div className="empty-state">No pending approvals 🎉</div>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Seller</th>
                <th>Car</th>
                <th>Date Submitted</th>
                <th>Shortcut</th>
              </tr>
            </thead>
            <tbody>
              {limited.map((car) => (
                <tr key={car.id}>
                  <td>{car.seller?.name || "Unknown"}</td>
                  <td>
                    {car.brand} - {car.name}
                    <br />
                    <small>{car.model}</small>
                  </td>
                  <td>
                    {car.createdAt ? new Date(car.createdAt).toLocaleDateString() : "-"}
                  </td>
                  <td>
                    <button
                      className="btn approve"
                      onClick={() => navigate("/admin/approvals", { state: { focusId: car.id } })}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
