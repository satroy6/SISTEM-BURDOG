import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <Outlet /> {/* Ini yang akan diganti dengan komponen child-nya */}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
