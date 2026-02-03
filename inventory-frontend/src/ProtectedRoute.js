import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token && token !== "invalid" ? children : <Navigate to="/Login" />;
}

export default ProtectedRoute;
