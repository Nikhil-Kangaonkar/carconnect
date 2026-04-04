import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaUser, FaPhone, FaSearch, FaTimes } from "react-icons/fa";
import "./UserManagement.css";

const API_BASE = "http://localhost:8080";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [detailUser, setDetailUser] = useState(null);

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

  const initials = (name) => {
    if (!name || !name.trim()) return "?";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="user-management">
      <div className="user-management-header">
        <div>
          <h2>User management</h2>
          <p className="user-management-sub">
            Customer accounts (role: USER). Search and open details.
          </p>
        </div>
        <div className="user-management-meta">
          {loading ? "Loading…" : `${filteredUsers.length} user${filteredUsers.length !== 1 ? "s" : ""}`}
        </div>
      </div>

      <div className="search-bar">
        <FaSearch className="search-icon" aria-hidden />
        <input
          type="search"
          placeholder="Search by name, email, or mobile…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoComplete="off"
        />
      </div>

      {loading ? (
        <div className="empty-state">Loading users…</div>
      ) : filteredUsers.length === 0 ? (
        <div className="empty-state">No users match your search.</div>
      ) : (
        <div className="table-wrapper">
          <table className="admin-table user-table">
            <thead>
              <tr>
                <th className="col-user">User</th>
                <th className="col-email">Email</th>
                <th className="col-mobile">Mobile</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="avatar" aria-hidden>
                        {initials(user.userName)}
                      </div>
                      <div className="user-info-text">
                        <span className="user-name">{user.userName}</span>
                        {user.role ? (
                          <span className="user-role-pill">{user.role}</span>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="cell-email">{user.email}</td>
                  <td className="cell-mobile">
                    <FaPhone className="cell-mobile-icon" aria-hidden />
                    <span>{user.mobileNumber || "—"}</span>
                  </td>
                  <td className="cell-actions">
                    <button
                      type="button"
                      className="btn-view-user"
                      onClick={() => setDetailUser(user)}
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

      {detailUser ? (
        <div
          className="user-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="user-modal-title"
          onClick={() => setDetailUser(null)}
        >
          <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="user-modal-header">
              <h3 id="user-modal-title">User details</h3>
              <button
                type="button"
                className="user-modal-close"
                onClick={() => setDetailUser(null)}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>
            <dl className="user-modal-body">
              <div>
                <dt>Name</dt>
                <dd>{detailUser.userName}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{detailUser.email}</dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd>{detailUser.mobileNumber || "—"}</dd>
              </div>
              {detailUser.role ? (
                <div>
                  <dt>Role</dt>
                  <dd>{detailUser.role}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default UserManagement;
