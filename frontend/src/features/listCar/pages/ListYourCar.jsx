import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import { FaPlus, FaEdit, FaTrash, FaCar, FaTimes, FaUserCircle } from "react-icons/fa";
import "./ListYourCar.css";
import { UserCarContext } from "../../../context/UserCarContext";
import axios from "axios";

const API_BASE = "http://localhost:8080";

const fmtRupee = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const ListYourCar = () => {
  const { userCars, deleteCar, setCars } = useContext(UserCarContext);

  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sellerBookings, setSellerBookings] = useState([]);
  const [bookingDetail, setBookingDetail] = useState(null);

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
    listingType: "rent", // rent | sell
    sellerEmail: "",
    image: null,
    document: null,
  });

  const refreshListings = useCallback(async () => {
    const storedEmail = localStorage.getItem("email") || "";
    setFormData((prev) => ({ ...prev, sellerEmail: storedEmail }));

    const token = localStorage.getItem("token");
    if (!token || !storedEmail) return;

    try {
      const [carsRes, bookRes] = await Promise.all([
        axios.get(`${API_BASE}/api/cars/by-seller`, {
          params: { sellerEmail: storedEmail },
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${API_BASE}/api/seller/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setCars(carsRes.data || []);
      setSellerBookings(bookRes.data || []);
    } catch (err) {
      console.error("Failed to load listings or bookings", err);
    }
  }, [setCars]);

  useEffect(() => {
    refreshListings();
  }, [refreshListings]);

  const bookingByCarId = useMemo(() => {
    const m = {};
    for (const b of sellerBookings) {
      const cid = b.carId;
      if (cid == null) continue;
      const prev = m[cid];
      if (!prev || (b.bookingId ?? 0) > (prev.bookingId ?? 0)) m[cid] = b;
    }
    return m;
  }, [sellerBookings]);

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
      await axios.delete(`${API_BASE}/api/cars/${car.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      await refreshListings();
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
    const requirePrice = listingType === "sell";
    const requireRent = listingType === "rent";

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
          `${API_BASE}/api/cars/${carId}`,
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
          `${API_BASE}/api/cars/upload`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setEditingIndex(null);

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
      await refreshListings();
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
      listingType:
        car.listingType === "both" ? "rent" : car.listingType || "rent",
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
              placeholder="If selling the car else 0 (₹)"
              value={formData.price || ""}
              onChange={handleChange}
              type="number"
            />
          </div>
          <div className="form-group">
            <label>Rent Price per day (₹)</label>
            <input
              name="rentPrice"
              placeholder="If renting the car else 0 (₹)"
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
            <th>Booking</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!Array.isArray(userCars) || userCars.length === 0 ? (
            <tr>
              <td colSpan="13" className="empty">
                No cars listed yet
              </td>
            </tr>
          ) : (
            userCars.map((car, index) => {
              const booking = car.id != null ? bookingByCarId[car.id] : null;
              const unavailable =
                car.available === false || car.isAvailable === false;
              const showCustomerBtn = Boolean(booking);

              return (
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
                  <td className="booking-cell">
                    {showCustomerBtn ? (
                      <button
                        type="button"
                        className="btn-booking-detail"
                        onClick={() => setBookingDetail(booking)}
                      >
                        {booking.bookingType === "RENT"
                          ? "Rented — view renter"
                          : "Sold — view buyer"}
                      </button>
                    ) : unavailable && !booking ? (
                      <span className="booking-muted">Unavailable</span>
                    ) : (
                      <span className="booking-muted">—</span>
                    )}
                  </td>
                  <td className="actions">
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => handleEdit(index)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => handleDelete(index)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {bookingDetail ? (
        <div
          className="booking-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={() => setBookingDetail(null)}
        >
          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="booking-modal-header">
              <h3 id="booking-modal-title">
                <FaUserCircle />{" "}
                {bookingDetail.bookingType === "RENT"
                  ? "Renter details"
                  : "Buyer details"}
              </h3>
              <button
                type="button"
                className="booking-modal-close"
                onClick={() => setBookingDetail(null)}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>
            <div className="booking-modal-body">
              <p className="booking-modal-car">
                {bookingDetail.carBrand} {bookingDetail.carName}{" "}
                <small>({bookingDetail.carModel})</small>
              </p>
              <dl className="booking-modal-dl">
                <div>
                  <dt>Name</dt>
                  <dd>{bookingDetail.customerName || "—"}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{bookingDetail.customerEmail || "—"}</dd>
                </div>
                <div>
                  <dt>Mobile</dt>
                  <dd>{bookingDetail.customerMobile || "—"}</dd>
                </div>
                <div>
                  <dt>Deal type</dt>
                  <dd>
                    {bookingDetail.bookingType === "RENT"
                      ? "Rental"
                      : "Purchase"}
                  </dd>
                </div>
                {bookingDetail.bookingType === "RENT" ? (
                  <>
                    <div>
                      <dt>Start</dt>
                      <dd>{bookingDetail.startDate || "—"}</dd>
                    </div>
                    <div>
                      <dt>End</dt>
                      <dd>{bookingDetail.endDate || "—"}</dd>
                    </div>
                  </>
                ) : null}
                <div>
                  <dt>Total</dt>
                  <dd>{fmtRupee(bookingDetail.totalPrice)}</dd>
                </div>
                <div>
                  <dt>Booking status</dt>
                  <dd>{bookingDetail.bookingStatus || "—"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ListYourCar;
