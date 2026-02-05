import { useState } from "react";
import { FaEdit, FaTrash, FaCar, FaUser } from "react-icons/fa";
import "./CarManagement.css";

const CarManagement = () => {
  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Tesla Model S",
      owner: "John Doe",
      ownerEmail: "john@example.com",
      status: "Approved",
    },
    {
      id: 2,
      name: "BMW X5",
      owner: "Jane Smith",
      ownerEmail: "jane@example.com",
      status: "Approved",
    },
  ]);

  const editCar = (id) => {
    alert(`Edit functionality for car ID ${id} (implement form later)`);
  };

  const removeCar = (id) => {
    if (window.confirm("Are you sure you want to remove this car?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  return (
    <div className="car-management">
      <h2>Car Management</h2>

      {cars.length === 0 ? (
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
                    <FaCar /> <span>{car.name}</span>
                  </div>
                </td>

                <td>
                  <div className="owner-info">
                    <FaUser /> <span>{car.owner} ({car.ownerEmail})</span>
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
                  <button className="btn edit" onClick={() => editCar(car.id)}>
                    <FaEdit /> Edit
                  </button>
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
