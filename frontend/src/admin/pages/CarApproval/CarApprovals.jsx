import { useState } from "react";
import {
  FaCheck,
  FaTimes,
  FaEye,
  FaFilePdf,
  FaImage
} from "react-icons/fa";
import "./CarApprovals.css";

const CarApprovals = () => {
  const [pendingCars, setPendingCars] = useState([
    {
      id: 1,
      name: "Tesla Model S",
      owner: "User A",
      documents: {
        rc: "https://example.com/rc.pdf",
        insurance: "https://example.com/insurance.pdf",
        pollution: "https://example.com/pollution.pdf",
        images: [
          "https://via.placeholder.com/300x200",
          "https://via.placeholder.com/300x200"
        ]
      }
    },
    {
      id: 2,
      name: "BMW X5",
      owner: "User B",
      documents: {
        rc: "https://example.com/rc.pdf",
        insurance: "https://example.com/insurance.pdf",
        pollution: "https://example.com/pollution.pdf",
        images: [
          "https://via.placeholder.com/300x200"
        ]
      }
    }
  ]);

  const [selectedCar, setSelectedCar] = useState(null);

  const approveCar = (id) => {
    setPendingCars((prev) => prev.filter((car) => car.id !== id));
    setSelectedCar(null);
  };

  const rejectCar = (id) => {
    if (window.confirm("Reject this car after document review?")) {
      setPendingCars((prev) => prev.filter((car) => car.id !== id));
      setSelectedCar(null);
    }
  };

  return (
    <div className="car-approvals">
      <h2>Car Approval Requests</h2>

      {pendingCars.length === 0 ? (
        <div className="empty-state">No pending approvals 🎉</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Car</th>
              <th>Owner</th>
              <th>Documents</th>
            </tr>
          </thead>
          <tbody>
            {pendingCars.map((car) => (
              <tr key={car.id}>
                <td>{car.name}</td>
                <td>{car.owner}</td>
                <td>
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
              <h3>{selectedCar.name} — Documents</h3>
              <button
                className="close-btn"
                onClick={() => setSelectedCar(null)}
              >
                ×
              </button>
            </div>

            <div className="docs-section">
              <h4>Uploaded Documents</h4>

              <div className="doc-links">
                <a href={selectedCar.documents.rc} target="_blank">
                  <FaFilePdf /> RC Book
                </a>
                <a href={selectedCar.documents.insurance} target="_blank">
                  <FaFilePdf /> Insurance
                </a>
                <a href={selectedCar.documents.pollution} target="_blank">
                  <FaFilePdf /> Pollution
                </a>
              </div>
            </div>

            <div className="images-section">
              <h4>Car Images</h4>
              <div className="image-grid">
                {selectedCar.documents.images.map((img, index) => (
                  <div key={index} className="image-card">
                    <FaImage />
                    <img src={img} alt="car" />
                  </div>
                ))}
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
