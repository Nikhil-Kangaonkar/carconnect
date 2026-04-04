import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import {
  FaCheck,
  FaTimes,
  FaEye,
  FaFilePdf,
  FaImage,
} from "react-icons/fa";
import "./CarApprovals.css";

const API_BASE = "http://localhost:8080";

const toAbsoluteUrl = (url) => {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${API_BASE}${url}`;
  return `${API_BASE}/${url}`;
};

const CarApprovals = () => {
  const location = useLocation();
  const [pendingCars, setPendingCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPendingCars = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:8080/api/admin/cars/pending",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPendingCars(res.data || []);
    } catch (err) {
      console.error("Failed to load pending cars", err);
      setPendingCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingCars();
  }, []);

  useEffect(() => {
    const focusId = location?.state?.focusId;
    if (!focusId) return;
    const match = pendingCars.find((c) => c.id === focusId);
    if (match) setSelectedCar(match);
  }, [pendingCars, location?.state?.focusId]);

  const approveCar = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await axios.put(
        `http://localhost:8080/api/admin/cars/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      await fetchPendingCars();
      setSelectedCar(null);
      window.dispatchEvent(new Event("carconnect-cars-updated"));
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message || "Failed to approve car. Please try again.";
      alert(msg);
    }
  };

  const rejectCar = async (id) => {
    if (!window.confirm("Reject this car after document review?")) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await axios.put(
        `http://localhost:8080/api/admin/cars/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      await fetchPendingCars();
      setSelectedCar(null);
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message || "Failed to reject car. Please try again.";
      alert(msg);
    }
  };

  return (
    <div className="car-approvals">
      <h2>Car Approval Requests</h2>

      {loading ? (
        <div className="empty-state">Loading pending cars...</div>
      ) : pendingCars.length === 0 ? (
        <div className="empty-state">No pending approvals 🎉</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Car</th>
              <th>Seller</th>
              <th>Verify</th>
            </tr>
          </thead>
          <tbody>
            {pendingCars.map((car) => (
              <tr key={car.id}>
                <td>
                  {car.brand} - {car.name} <br />
                  <small>{car.model}</small>
                </td>
                <td>
                  {car.seller?.name || "Unknown"} <br />
                  <small>{car.seller?.mobileNumber || "No mobile"}</small>
                  <br />
                  <small>
                    Listed: {car.seller?.listingCount ?? 0}
                  </small>
                  <small style={{ display: "block" }}>{car.seller?.email}</small>
                </td>
                <td>
                  <button
                    className="btn approve"
                    onClick={() => approveCar(car.id)}
                    title="Approve without opening documents"
                  >
                    <FaCheck /> Approve
                  </button>{" "}
                  <button
                    className="btn reject"
                    onClick={() => rejectCar(car.id)}
                    title="Reject without opening documents"
                  >
                    <FaTimes /> Reject
                  </button>{" "}
                  <button
                    className="btn view"
                    onClick={() => setSelectedCar(car)}
                  >
                    <FaEye /> View Documents
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* DOCUMENT MODAL */}
      {selectedCar && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>
                {selectedCar.brand} - {selectedCar.name} — Documents
              </h3>
              <button
                className="close-btn"
                onClick={() => setSelectedCar(null)}
              >
                ×
              </button>
            </div>

            <div className="docs-section">
              <h4>Uploaded Document</h4>
              <div className="doc-links">
                {selectedCar.documentUrl ? (
                  <a
                    href={toAbsoluteUrl(selectedCar.documentUrl)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaFilePdf /> View Document
                  </a>
                ) : (
                  <span>No document uploaded.</span>
                )}
              </div>
            </div>

            <div className="images-section">
              <h4>Car Image</h4>
              <div className="image-grid">
                <div className="image-card">
                  {selectedCar.imageUrl ? (
                    <img src={toAbsoluteUrl(selectedCar.imageUrl)} alt="car" />
                  ) : (
                    <>
                      <FaImage />
                      <span className="muted">No image uploaded.</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="btn approve"
                onClick={() => approveCar(selectedCar.id)}
              >
                <FaCheck /> Approve
              </button>

              <button
                className="btn reject"
                onClick={() => rejectCar(selectedCar.id)}
              >
                <FaTimes /> Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarApprovals;
