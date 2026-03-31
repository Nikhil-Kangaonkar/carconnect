import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaCar, FaUser } from "react-icons/fa";
import "./CarManagement.css";

const CarManagement = () => {
  const API_BASE = "http://localhost:8080";
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCars = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/api/cars/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCars(res.data || []);
    } catch (err) {
      console.error("Failed to load cars", err);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const removeCar = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    if (!window.confirm("Are you sure you want to remove this car?")) return;

    try {
      await axios.delete(`${API_BASE}/api/cars/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchCars();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to delete car");
    }
  };

  return (
    <div className="car-management">
      <h2>Car Management</h2>

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : cars.length === 0 ? (
        <div className="empty-state">No cars available</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Car</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>
                  <div className="car-info">
                    <FaCar /> <span>{car.brand} - {car.name}</span>
                  </div>
                </td>

                <td>
                  <div className="owner-info">
                    <FaUser />{" "}
                    <span>
                      {car.seller?.name || "Unknown"} ({car.seller?.email})
                    </span>
                  </div>
                </td>

                <td>
                  <span
                    className={`status ${
                      car.status === "Approved" ? "approved" : "pending"
                    }`}
                  >
                    {car.status}
                  </span>
                </td>

                <td>
                  <button className="btn remove" onClick={() => removeCar(car.id)}>
                    <FaTrash /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CarManagement;
