import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function UserLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar role="student" />

      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}

export default UserLayout;