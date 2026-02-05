import { useState, useContext } from "react";
import { FaPlus, FaEdit, FaTrash, FaCar } from "react-icons/fa";
import "./ListYourCar.css";
import { UserCarContext } from "../../../context/UserCarContext";

const ListYourCar = () => {
  const { userCars, addCar, updateCar, deleteCar } = useContext(UserCarContext);

  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    fuel: "",
    transmission: "",
    seats: "",
    price: "",
    image: null,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 📂 Upload from system
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData({ ...formData, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.price || !formData.image) return;

    const newCar = {
      ...formData,
      id: Date.now(),
      image: preview,
      status: "Pending", // admin approval later
    };

    if (editingIndex !== null) {
      updateCar(editingIndex, newCar);
      setEditingIndex(null);
    } else {
      addCar(newCar);
    }

    setFormData({
      name: "",
      type: "",
      fuel: "",
      transmission: "",
      seats: "",
      price: "",
      image: null,
    });

    setPreview(null);
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setFormData(userCars[index]);
    setPreview(userCars[index].image);
    setEditingIndex(index);
    setShowForm(true);
  };

  return (
    <div className="list-car-page">
      <div className="list-header">
        <h2>
          <FaCar /> List Your Car
        </h2>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          <FaPlus /> Add Car
        </button>
      </div>

      {showForm && (
        <div className="car-form">
          <input
            name="name"
            placeholder="Car Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="type"
            placeholder="Car Type"
            value={formData.type}
            onChange={handleChange}
          />
          <input
            name="fuel"
            placeholder="Fuel Type"
            value={formData.fuel}
            onChange={handleChange}
          />
          <input
            name="transmission"
            placeholder="Transmission"
            value={formData.transmission}
            onChange={handleChange}
          />
          <input
            name="seats"
            placeholder="Seats"
            value={formData.seats}
            onChange={handleChange}
          />
          <input
            name="price"
            placeholder="Price per day"
            value={formData.price}
            onChange={handleChange}
          />

          <input type="file" accept="image/*" onChange={handleImageChange} />

          {preview && (
            <img src={preview} className="preview-img" alt="preview" />
          )}

          <div className="form-actions">
            <button onClick={handleSubmit}>
              {editingIndex !== null ? "Update" : "Submit"}
            </button>
            <button className="cancel" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <table className="car-table">
        <thead>
          <tr>
            <th>Car</th>
            <th>Type</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userCars.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                No cars listed yet
              </td>
            </tr>
          ) : (
            userCars.map((car, index) => (
              <tr key={car.id}>
                <td>{car.name}</td>
                <td>{car.type}</td>
                <td>${car.price}</td>
                <td>
                  <span className="status pending">{car.status}</span>
                </td>
                <td className="actions">
                  <button onClick={() => handleEdit(index)}>
                    <FaEdit />
                  </button>
                  <button onClick={() => deleteCar(index)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListYourCar;
