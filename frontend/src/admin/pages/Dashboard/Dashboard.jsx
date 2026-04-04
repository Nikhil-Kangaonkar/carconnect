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

const fmtInr = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;

const Dashboard = () => {
  const navigate = useNavigate();
  const [pendingCars, setPendingCars] = useState([]);
  const [loadingPending, setLoadingPending] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCars: 0,
    rentalBookingsCount: 0,
    totalRevenue: 0,
    pendingCarApprovals: 0,
  });

  useEffect(() => {
    const fetchPending = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        setLoadingPending(true);
        const res = await axios.get(`${API_BASE}/api/admin/cars/pending`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPendingCars(res.data || []);
      } catch (err) {
        console.error("Failed to load pending approvals", err);
        setPendingCars([]);
      } finally {
        setLoadingPending(false);
      }
    };
    fetchPending();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        setStatsLoading(true);
        const res = await axios.get(`${API_BASE}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const d = res.data || {};
        setStats({
          totalUsers: d.totalUsers ?? 0,
          totalCars: d.totalCars ?? 0,
          rentalBookingsCount: d.rentalBookingsCount ?? 0,
          totalRevenue: d.totalRevenue ?? 0,
          pendingCarApprovals: d.pendingCarApprovals ?? 0,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setStatsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = useMemo(
    () => [
      {
        id: "users",
        icon: <FaUsers />,
        value: statsLoading ? "—" : stats.totalUsers,
        label: "Total users",
        type: "info",
      },
      {
        id: "cars",
        icon: <FaCar />,
        value: statsLoading ? "—" : stats.totalCars,
        label: "Total cars listed",
        type: "info",
      },
      {
        id: "rentals",
        icon: <FaCarSide />,
        value: statsLoading ? "—" : stats.rentalBookingsCount,
        label: "Rental bookings",
        type: "success",
      },
      {
        id: "revenue",
        icon: <FaMoneyBillWave />,
        value: statsLoading ? "—" : fmtInr(stats.totalRevenue),
        label: "Total revenue (all bookings)",
        type: "success",
      },
      {
        id: "pending",
        icon: <FaClipboardCheck />,
        value: statsLoading ? "—" : stats.pendingCarApprovals,
        label: "Pending car approvals",
        type: "danger",
      },
    ],
    [stats, statsLoading]
  );

  const limited = useMemo(() => pendingCars.slice(0, 3), [pendingCars]);

  return (
    <div className="dashboard-page">
      <div className="dashboard">
        {statCards.map((stat) => (
          <div key={stat.id} className={`stat-card ${stat.type}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <div className="dashboard-section-head">
          <h2>Pending approvals</h2>
          <button
            type="button"
            className="btn view"
            onClick={() => navigate("/admin/approvals")}
          >
            View all
          </button>
        </div>

        {loadingPending ? (
          <div className="empty-state">Loading...</div>
        ) : limited.length === 0 ? (
          <div className="empty-state">No pending approvals 🎉</div>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Seller</th>
                <th>Car</th>
                <th>Date submitted</th>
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
                    {car.createdAt
                      ? new Date(car.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn approve"
                      onClick={() =>
                        navigate("/admin/approvals", {
                          state: { focusId: car.id },
                        })
                      }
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
