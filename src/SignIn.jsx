import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ===== STEP 3 : AUTO REDIRECT ===== */
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
      navigate("/admin/dashboard");
    }

    if (role === "student") {
      navigate("/user/dashboard");
    }
  }, [navigate]);

  /* ===== LOGIN FUNCTION ===== */
  const handleLogin = () => {

    // ADMIN LOGIN
    if (email === "admin@demo.com" && password === "admin123") {
      localStorage.setItem("loggedInUser", email);
      localStorage.setItem("role", "admin");

      navigate("/admin/dashboard");
      return;
    }

    // STUDENT LOGIN
    if (email && password) {
      localStorage.setItem("loggedInUser", email);
      localStorage.setItem("role", "student");

      navigate("/user/dashboard");
      return;
    }

    alert("Invalid credentials");
  };

  return (
    <div className="login-page">

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Sign In</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
        >
          Login
        </motion.button>

        <p>
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>
            Sign Up
          </span>
        </p>
      </motion.div>

    </div>
  );
}

export default SignIn;