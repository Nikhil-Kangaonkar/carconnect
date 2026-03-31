import { Route, Routes, Navigate } from "react-router-dom";

import SignIn from "./features/auth/pages/SignIn";
import Register from "./features/auth/pages/Register";

import PrivateRoute from "./PrivateRoutes/PrivateRoute";
import PageLayout from "./components/layouts/PageLayout";

import Home from "./features/home/pages/Home";
import Cars from "./features/cars/pages/Cars";
import CarDetails from "./features/cars/pages/CarsDetails";
import MyBooking from "./features/booking/pages/MyBookings";
import Booking from "./features/booking/pages/Booking";
import ListYourCar from "./features/listCar/pages/ListYourCar";
import UserProfile from "./features/profile/UserProfile";

import AdminLayout from "./admin/layout/AdminLayout";
import Dashboard from "./admin/pages/Dashboard/Dashboard";
import CarApprovals from "./admin/pages/CarApproval/CarApprovals";
import CarManagement from "./admin/pages/CarManagement/CarManagement";
import UserManagement from "./admin/pages/UserManagement/UserManagement";
import AdminProfile from "./admin/pages/AdminProfile/AdminProfile";

const App = () => {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public Routes */}
      <Route path="/login" element={<SignIn />} />
      <Route path="/register" element={<Register />} />


      {/* User Routes (only for USER role) */}
      <Route
        path="/"
        element={
          <PrivateRoute requiredRole="USER">
            <PageLayout />
          </PrivateRoute>
        }
      >
        <Route path="home" element={<Home />} />
        <Route path="cars" element={<Cars />} />
        <Route path="cars/:id" element={<CarDetails />} />
        <Route path="booking/:id" element={<Booking />} />
        <Route path="my-bookings" element={<MyBooking />} />
        <Route path="list-your-car" element={<ListYourCar />} />
        <Route path="profile" element={<UserProfile />} />
      </Route>

      {/* Admin Routes (only for ADMIN role) */}
      <Route
        path="/admin"
        element={
          <PrivateRoute requiredRole="ADMIN">
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="approvals" element={<CarApprovals />} />
        <Route path="cars" element={<CarManagement />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
