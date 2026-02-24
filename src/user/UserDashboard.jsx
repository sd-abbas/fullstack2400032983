import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function UserDashboard() {
  const navigate = useNavigate();

  const cardAnimation = {
    whileHover: { y: -8, scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.3 }
  };

  const user = localStorage.getItem("loggedInUser");

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="form-title">Welcome {user}</h2>

      {/* ===== USER DASHBOARD CARDS ===== */}
      <div className="dashboard-grid">

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/career-assessment")}
        >
          <h3>🧠 Career Assessment</h3>
          <p>Discover suitable career paths</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/personality-test")}
        >
          <h3>🧩 Personality Test</h3>
          <p>Understand your personality traits</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/skills-evaluation")}
        >
          <h3>⚡ Skills Evaluation</h3>
          <p>Analyze your technical skills</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/test-result")}
        >
          <h3>📊 My Results</h3>
          <p>View assessment performance</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/careers")}
        >
          <h3>🚀 Career Suggestions</h3>
          <p>Explore recommended careers</p>
        </motion.div>

        <motion.div
          {...cardAnimation}
          className="card dashboard-card"
          onClick={() => navigate("/student/chat")}
        >
          <h3>💬 Ask Admin</h3>
          <p>Chat for career guidance</p>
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

export default UserDashboard;