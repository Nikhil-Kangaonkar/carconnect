import { FaUsers, FaCar, FaClipboardCheck, FaCarSide, FaMoneyBillWave } from "react-icons/fa";
import "./Dashboard.css";

const stats = [
  { id: 1, icon: <FaUsers />, value: 124, label: "Total Users", type: "info" },
  { id: 2, icon: <FaUsers />, value: 112, label: "Active Users", type: "success" },
  { id: 3, icon: <FaUsers />, value: 12, label: "Blocked Users", type: "danger" },
  { id: 4, icon: <FaCar />, value: 58, label: "Total Cars", type: "info" },
  { id: 5, icon: <FaCarSide />, value: 24, label: "Cars Rented", type: "success" },
  { id: 6, icon: <FaMoneyBillWave />, value: "$12,540", label: "Revenue", type: "success" },
  { id: 7, icon: <FaClipboardCheck />, value: 6, label: "Pending Approvals", type: "danger" },
];

// Sample pending approvals (limited for dashboard preview)
const pendingApprovals = [
  { id: 1, user: "John Doe", car: "Toyota Camry", date: "2026-02-02" },
  { id: 2, user: "Jane Smith", car: "Honda City", date: "2026-02-01" },
  { id: 3, user: "Robert Brown", car: "Ford Mustang", date: "2026-01-30" },
];

const Dashboard = () => {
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
        <h2>Pending Approvals</h2>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Car</th>
              <th>Date Submitted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingApprovals.map((item) => (
              <tr key={item.id}>
                <td>{item.user}</td>
                <td>{item.car}</td>
                <td>{item.date}</td>
                <td>
                  <button className="btn approve">Approve</button>
                  <button className="btn reject">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Future sections: new users, recent rentals, etc. can be added here */}
    </div>
  );
};

export default Dashboard;
