import { useState, useMemo } from "react";
import { FaUser, FaBan, FaCheck, FaPhone, FaCar, FaSearch } from "react-icons/fa";
import "./UserManagement.css";

const UserManagement = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      mobile: "+91 9876543210",
      status: "Active",
      bought: 5,
      sold: 3,
      rented: 2,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      mobile: "+91 9123456780",
      status: "Blocked",
      bought: 2,
      sold: 1,
      rented: 0,
    },
    {
      id: 3,
      name: "Robert Brown",
      email: "robert@example.com",
      mobile: "+91 9871234567",
      status: "Active",
      bought: 8,
      sold: 5,
      rented: 3,
    },
  ]);

  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, status: user.status === "Active" ? "Blocked" : "Active" }
          : user
      )
    );
  };

  const filteredUsers = useMemo(() => {
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.mobile.includes(search)
    );
  }, [search, users]);

  return (
    <div className="user-management">
      <h2>User Management</h2>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search by name, email, or mobile..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table wrapper for horizontal scroll */}
      {filteredUsers.length === 0 ? (
        <div className="empty-state">No users found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Activity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  {/* User Info */}
                  <td>
                    <div className="user-info">
                      <div className="avatar">
                        <FaUser />
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td className="mobile">
                    <FaPhone /> {user.mobile}
                  </td>

                  {/* Activity Column: Totals only, no +/- */}
                  <td className="activity">
                    <span className="activity-item">
                      <FaCar className="icon bought" /> {user.bought} Bought
                    </span>
                    <span className="activity-item">
                      <FaCar className="icon sold" /> {user.sold} Sold
                    </span>
                    <span className="activity-item">
                      <FaCar className="icon rented" /> {user.rented} Rented
                    </span>
                  </td>

                  {/* Status */}
                  <td>
                    <span
                      className={`status ${
                        user.status === "Active" ? "active" : "blocked"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="actions">
                    <button className="btn view">View</button>
                    <button className="btn edit">Edit</button>
                    <button className="btn reset">Reset PW</button>
                    <button
                      className={`btn ${
                        user.status === "Active" ? "danger" : "success"
                      }`}
                      onClick={() => toggleStatus(user.id)}
                    >
                      {user.status === "Active" ? "Block" : "Unblock"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
