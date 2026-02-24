import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />

      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;