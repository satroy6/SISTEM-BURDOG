import { createBrowserRouter } from "react-router-dom";

import RootRedirect from "./pages/RootRedirect";
import Login from "./pages/Login";

// Layouts (bisa ditambahkan jika nanti butuh sidebar, header, dll)
import RedirectIfLoggedIn from "./components/auth/RedirectIfLoggedIn";
import RequireAuth from "./components/auth/RequireAuth";

// Pages User
import Dashboard from "./pages/Dashboard";
import Motor from "./pages/Motor";
import Pemesanan from "./pages/Pemesanan";
import Pembayaran from "./pages/Pembayaran";
import Riwayat from "./pages/Riwayat"

// Pages Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import KelolaMotor from "./pages/admin/KelolaMotor";
import VerifikasiPembayaran from "./pages/admin/VerifikasiPembayaran";
import DetailPembayaran from "./pages/admin/DetailPembayaran";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />, // Cek is_logged_in dan arahkan
  },
  {
    path: "/login",
    element: <RedirectIfLoggedIn />, // Kalau udah login, redirect
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  // Route untuk user biasa
  {
    path: "/dashboard",
    element: <RequireAuth />, // Cek token
    children: [
      { index: true, element: <Dashboard /> },
      { path: "motor", element: <Motor /> },
      { path: "pemesanan", element: <Pemesanan /> },
      { path: "pembayaran", element: <Pembayaran /> },
      { path: "riwayat", element: <Riwayat /> },

    ],
  },
  // Route untuk admin
  {
    path: "/admin",
    element: <RequireAuth />,
    children: [
      { path: "AdminDashboard", element: <AdminDashboard /> },
      { path: "detail-pembayaran", element: <DetailPembayaran /> },
      { path: "kelola-motor", element: <KelolaMotor /> },
      { path: "verifikasi-pembayaran", element: <VerifikasiPembayaran /> },
      
    ],
  },
]);

export default router;
