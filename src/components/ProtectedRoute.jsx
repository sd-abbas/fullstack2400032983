import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

  const user = localStorage.getItem("loggedInUser");
  const userRole = localStorage.getItem("role");

  if (!user) {
    return <Navigate to="/signin" />;
  }

  if (role && role !== userRole) {
    return <Navigate to="/signin" />;
  }

  return children;
}

export default ProtectedRoute;