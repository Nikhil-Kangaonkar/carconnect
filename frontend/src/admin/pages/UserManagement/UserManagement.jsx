import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaUser, FaPhone, FaSearch } from "react-icons/fa";
import "./UserManagement.css";

const UserManagement = () => {
  const API_BASE = "http://localhost:8080";
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => {
      return (
        (u.userName || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.mobileNumber || "").toLowerCase().includes(q)
      );
    });
  }, [search, users]);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/api/admin/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data || []);
      } catch (err) {
        console.error("Failed to load users", err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="user-management">
      <div className="user-management-header">
        <h2>User Management</h2>
        <div className="user-management-meta">
          Showing {loading ? 0 : filteredUsers.length} users
        </div>
      </div>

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
      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : filteredUsers.length === 0 ? (
        <div className="empty-state">No users found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Mobile</th>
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
                      <span>{user.userName}</span>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td className="mobile">
                    <FaPhone /> {user.mobileNumber}
                  </td>

                  <td className="actions">
                    <button
                      className="btn view"
                      onClick={() =>
                        alert(
                          `${user.userName} (${user.email})\nMobile: ${user.mobileNumber}`
                        )
                      }
                    >
                      View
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
