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

import AdminRoute from "./admin/routes/AdminRoute";
import AdminLayout from "./admin/layout/AdminLayout";

import Dashboard from "./admin/pages/Dashboard/Dashboard";
import CarApprovals from "./admin/pages/CarApproval/CarApprovals";
import UserManagement from "./admin/pages/UserManagement/UserManagement";
import CarManagement from "./admin/pages/CarManagement/CarManagement";
import AdminProfile from "./admin/pages/AdminProfile/AdminProfile";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<SignIn />} />
      <Route path="/register" element={<Register />} />

      <Route element={<PrivateRoute />}>
        <Route element={<PageLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/my-bookings" element={<MyBooking />} />
          <Route path="/list-your-car" element={<ListYourCar />} />
          <Route path="/profile" element={<UserProfile />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/approvals" element={<CarApprovals />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/cars" element={<CarManagement />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
