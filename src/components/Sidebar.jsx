import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

function Sidebar({ role }) {

  const navigate = useNavigate();
  const location = useLocation();

  /* ===== ADMIN LINKS ===== */
  const adminLinks = [
    { path: "/admin/dashboard", label: "🏠 Dashboard" },
    { path: "/admin/manage-tests", label: "📝 Manage Tests" },
    { path: "/admin/edit-questions", label: "✏ Edit Questions" },
    { path: "/admin/students", label: "👨‍🎓 Students" },
    { path: "/admin/student-results", label: "📊 Results" },
    { path: "/admin/chat", label: "💬 Chat" }
  ];

  /* ===== USER LINKS ===== */
  const userLinks = [
    { path: "/user/dashboard", label: "🏠 Dashboard" },
    { path: "/user/career-assessment", label: "Career Test" },
    { path: "/skills-evaluation", label: "⚡ Skills Test" },
    { path: "/test-result", label: "📈 My Results" },
    { path: "/careers", label: "🚀 Careers" },
    { path: "/student/chat", label: "💬 Chat" }
  ];

  const links = role === "admin" ? adminLinks : userLinks;

  /* ===== LOGOUT ===== */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <motion.div
      className="sidebar"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="logo">PathFinder</h2>

      {/* NAVIGATION */}
      <div className="nav-links">
        {links.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className={
              location.pathname === link.path
                ? "active-link"
                : ""
            }
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* LOGOUT BUTTON */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="logout-btn"
        onClick={handleLogout}
      >
        🚪 Logout
      </motion.button>
    </motion.div>
  );
}

export default Sidebar;