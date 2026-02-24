import { motion } from "framer-motion";
import { Link, Outlet } from "react-router-dom";
import "./dashboard.css";

function DashboardLayout() {
  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <motion.div
        className="sidebar"
        initial={{ x: -200 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2>PathFinder</h2>

        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/manage-tests">Manage Tests</Link>
        <Link to="/admin/edit-questions">Edit Questions</Link>
        <Link to="/admin/students">Students</Link>
        <Link to="/admin/student-results">Results</Link>
        <Link to="/admin/chat">Chat</Link>
      </motion.div>

      {/* PAGE CONTENT */}
      <motion.div
        className="dashboard-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Outlet />
      </motion.div>

    </div>
  );
}

export default DashboardLayout;