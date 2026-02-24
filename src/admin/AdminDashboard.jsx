import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("role");
    alert("Logged out successfully!");
    navigate("/signin");
  };

  const cardAnimation = {
    whileHover: { y: -8, scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.3 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="form-title">Admin Dashboard</h2>

      {/* ===== DASHBOARD STATS ===== */}
      <div className="dashboard-grid">

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/manage-tests")}
        >
          <h3>📝 Manage Tests</h3>
          <p>Create & control assessments</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/students")}
        >
          <h3>👨‍🎓 Students</h3>
          <p>View registered students</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/student-results")}
        >
          <h3>📊 Results</h3>
          <p>Analyze student performance</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/edit-questions")}
        >
          <h3>✏️ Edit Questions</h3>
          <p>Update assessment questions</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/recommendations")}
        >
          <h3>🎯 Career Suggestions</h3>
          <p>Manage career recommendations</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/admin/chat")}
        >
          <h3>💬 Student Queries</h3>
          <p>Chat with students</p>
        </motion.div>

      </div>

      {/* LOGOUT */}
      <div style={{ marginTop: "30px" }}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="button secondary"
          onClick={handleLogout}
        >
          Logout
        </motion.button>
      </div>
    </motion.div>
  );
}

export default AdminDashboard;