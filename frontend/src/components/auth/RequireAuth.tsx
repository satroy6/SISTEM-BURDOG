import { Navigate, Outlet } from "react-router-dom";

const RequireAuth = () => {
  const isLoggedIn = localStorage.getItem("is_logged_in") === "true";

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default RequireAuth;
