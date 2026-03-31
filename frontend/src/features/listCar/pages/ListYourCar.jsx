import { useState, useContext, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaCar } from "react-icons/fa";
import "./ListYourCar.css";
import { UserCarContext } from "../../../context/UserCarContext";
import axios from "axios";

const ListYourCar = () => {
  const { userCars, addCar, updateCar, deleteCar, setCars } =
    useContext(UserCarContext);

  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    brand: "",
    name: "",
    model: "",
    year: "",
    registration: "",
    fuel: "",
    transmission: "",
    seats: "",
    price: "",
    rentPrice: "",
    description: "",
    city: "",
    state: "",
    listingType: "rent", // rent, sell, both
    sellerEmail: "",
    image: null,
    document: null,
  });

  useEffect(() => {
    const storedEmail = localStorage.getItem("email") || "";
    setFormData((prev) => ({ ...prev, sellerEmail: storedEmail }));

    if (!storedEmail) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchCars = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/cars/by-seller",
          {
            params: { sellerEmail: storedEmail },
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCars(res.data || []);
      } catch (err) {
        console.error("Failed to load user cars", err);
      }
    };

    fetchCars();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 📂 Upload from system
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, image: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleDocumentChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, document: file }));
  };

  const handleDelete = async (index) => {
    const car = userCars[index];
    if (!car) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to delete a car.");
      return;
    }

    // If car has no id yet (purely local), just remove from context
    if (!car.id) {
      deleteCar(index);
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/api/cars/${car.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      deleteCar(index);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to delete car. Please try again."
      );
    }
  };

  const handleSubmit = async () => {
    setError("");

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to list a car.");
      return;
    }

    const isEditing = editingIndex !== null;
    const editingCar = isEditing ? userCars[editingIndex] : null;
    const carId = editingCar?.id;

    const listingType = formData.listingType;
    const requirePrice = listingType === "sell" || listingType === "both";
    const requireRent = listingType === "rent" || listingType === "both";

    if (
      !formData.brand ||
      !formData.name ||
      !formData.model ||
      !formData.year ||
      !formData.registration ||
      !formData.city ||
      !formData.state ||
      !formData.sellerEmail ||
      !formData.seats
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (requirePrice && !formData.price) {
      setError("Please enter Sale Price.");
      return;
    }
    if (requireRent && !formData.rentPrice) {
      setError("Please enter Rent Price per day.");
      return;
    }

    if (!isEditing) {
      if (!formData.image) {
        setError("Please upload Car Photos.");
        return;
      }
      if (!formData.document) {
        setError("Please upload Car Document.");
        return;
      }
    }

    const priceValue = formData.price ? Number(formData.price) : 0;
    const rentPriceValue = formData.rentPrice ? Number(formData.rentPrice) : 0;
    const seatsValue = formData.seats ? Number(formData.seats) : 0;

    const payload = new FormData();
    payload.append("brand", formData.brand);
    payload.append("name", formData.name);
    payload.append("model", formData.model);
    payload.append("year", formData.year);
    payload.append("registration", formData.registration);
    payload.append("fuel", formData.fuel);
    payload.append("transmission", formData.transmission);
    payload.append("seats", String(seatsValue));
    payload.append("price", String(priceValue));
    payload.append("rentPrice", String(rentPriceValue));
    payload.append("description", formData.description);
    payload.append("city", formData.city);
    payload.append("state", formData.state);
    payload.append("listingType", formData.listingType);
    payload.append("sellerEmail", formData.sellerEmail);
    if (formData.image) {
      payload.append("image", formData.image);
    }
    if (formData.document) {
      payload.append("document", formData.document);
    }

    const jsonBody = {
      brand: formData.brand,
      name: formData.name,
      model: formData.model,
      year: Number(formData.year),
      registration: formData.registration,
      fuel: formData.fuel,
      transmission: formData.transmission,
      seats: seatsValue,
      price: priceValue,
      rentPrice: rentPriceValue,
      description: formData.description,
      city: formData.city,
      state: formData.state,
      listingType: formData.listingType,
      sellerEmail: formData.sellerEmail,
    };

    try {
      setSubmitting(true);

      let response;
      if (isEditing && carId) {
        response = await axios.put(
          `http://localhost:8080/api/cars/${carId}`,
          jsonBody,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
      } else {
        response = await axios.post(
          "http://localhost:8080/api/cars/upload",
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              // IMPORTANT: do not set Content-Type for FormData
            },
          }
        );
      }

      const savedCar = {
        ...response.data,
        image: preview || response.data.imageUrl,
      };

      if (editingIndex !== null) {
        updateCar(editingIndex, savedCar);
        setEditingIndex(null);
      } else {
        addCar(savedCar);
      }

      setFormData((prev) => ({
        brand: "",
        name: "",
        model: "",
        year: "",
        registration: "",
        fuel: "",
        transmission: "",
        seats: "",
        price: "",
        rentPrice: "",
        description: "",
        city: "",
        state: "",
        listingType: "rent",
        sellerEmail: prev.sellerEmail,
        image: null,
        document: null,
      }));
      setPreview(null);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to submit car. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (index) => {
    const car = userCars[index] || {};
    setFormData({
      brand: car.brand || "",
      name: car.name || "",
      model: car.model || "",
      year: car.year != null ? String(car.year) : "",
      registration: car.registration || "",
      fuel: car.fuel || "",
      transmission: car.transmission || "",
      seats: car.seats != null ? String(car.seats) : "",
      price: car.price != null ? String(car.price) : "",
      rentPrice: car.rentPrice != null ? String(car.rentPrice) : "",
      description: car.description || "",
      city: car.city || "",
      state: car.state || "",
      listingType: car.listingType || "rent",
      sellerEmail:
        car.sellerEmail || car.seller?.email || formData.sellerEmail || "",
      image: null,
      document: null,
    });
    setPreview(car.image || car.imageUrl || null);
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
          <div className="form-group">
            <label>Brand *</label>
            <input
              name="brand"
              placeholder="e.g. Toyota"
              value={formData.brand || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Car Name *</label>
            <input
              name="name"
              placeholder="e.g. Fortuner"
              value={formData.name || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Model *</label>
            <input
              name="model"
              placeholder="e.g. 2.8 Sigma 4X4"
              value={formData.model || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Year *</label>
            <input
              name="year"
              placeholder="e.g. 2022"
              value={formData.year || ""}
              onChange={handleChange}
              type="number"
            />
          </div>
          <div className="form-group">
            <label>Registration Number *</label>
            <input
              name="registration"
              placeholder="e.g. KA01AB1234"
              value={formData.registration || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Fuel Type</label>
            <input
              name="fuel"
              placeholder="e.g. Diesel / Petrol"
              value={formData.fuel || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Transmission</label>
            <input
              name="transmission"
              placeholder="e.g. Automatic / Manual"
              value={formData.transmission || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Seats</label>
            <input
              name="seats"
              placeholder="e.g. 7"
              value={formData.seats || ""}
              onChange={handleChange}
              type="number"
            />
          </div>
          <div className="form-group">
            <label>Sale Price (₹)</label>
            <input
              name="price"
              placeholder="If selling the car"
              value={formData.price || ""}
              onChange={handleChange}
              type="number"
            />
          </div>
          <div className="form-group">
            <label>Rent Price per day (₹)</label>
            <input
              name="rentPrice"
              placeholder="If renting the car"
              value={formData.rentPrice || ""}
              onChange={handleChange}
              type="number"
            />
          </div>
          <div className="form-group form-group--full">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Tell renters/buyers about condition, features, usage, etc."
              value={formData.description || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>City *</label>
            <input
              name="city"
              placeholder="e.g. Bangalore"
              value={formData.city || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>State *</label>
            <input
              name="state"
              placeholder="e.g. Karnataka"
              value={formData.state || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Contact Email *</label>
            <input
              name="sellerEmail"
              placeholder="We’ll share this with interested customers"
              value={formData.sellerEmail || ""}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Listing Type</label>
            <select
              name="listingType"
              value={formData.listingType}
              onChange={handleChange}
            >
              <option value="rent">Rent</option>
              <option value="sell">Sell</option>
              <option value="both">Both</option>
            </select>
          </div>
          <div className="form-group">
            <label>Car Photos (JPG/PNG)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            <small>Upload at least one clear exterior or interior photo.</small>
          </div>
          <div className="form-group">
            <label>RC / Insurance Document (PDF or Image)</label>
            <input
              type="file"
              accept="application/pdf,image/*"
              onChange={handleDocumentChange}
            />
            <small>This will used for verification only.</small>
          </div>
          {preview && (
            <img src={preview} className="preview-img" alt="preview" />
          )}
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button onClick={handleSubmit} disabled={submitting}>
              {submitting
                ? "Submitting..."
                : editingIndex !== null
                ? "Update"
                : "Submit"}
            </button>
            <button
              className="cancel"
              onClick={() => {
                setShowForm(false);
                setEditingIndex(null);
                setPreview(null);
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <table className="car-table">
        <thead>
          <tr>
            <th>Brand</th>
            <th>Name</th>
            <th>Model</th>
            <th>Year</th>
            <th>Registration</th>
            <th>City</th>
            <th>State</th>
            <th>Listing Type</th>
            <th>Sale Price</th>
            <th>Rent Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!Array.isArray(userCars) || userCars.length === 0 ? (
            <tr>
              <td colSpan="12" className="empty">
                No cars listed yet
              </td>
            </tr>
          ) : (
            userCars.map((car, index) => (
              <tr key={car.id ?? index}>
                <td>{car.brand}</td>
                <td>{car.name}</td>
                <td>{car.model}</td>
                <td>{car.year}</td>
                <td>{car.registration}</td>
                <td>{car.city}</td>
                <td>{car.state}</td>
                <td>{car.listingType}</td>
                <td>{car.price}</td>
                <td>{car.rentPrice}</td>
                <td>
                  <span className="status pending">{car.status}</span>
                </td>
                <td className="actions">
                  <button onClick={() => handleEdit(index)}>
                    <FaEdit />
                  </button>
                <button onClick={() => handleDelete(index)}>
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
