import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const isAdmin = true; // replace with admin check

  return isAdmin ? <Outlet /> : <Navigate to="/home" replace />;
};

export default AdminRoute;
