import { Navigate, Outlet } from "react-router-dom";

const RedirectIfLoggedIn = () => {
  const isLoggedIn = localStorage.getItem("is_logged_in") === "true";

  return isLoggedIn ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

export default RedirectIfLoggedIn;
