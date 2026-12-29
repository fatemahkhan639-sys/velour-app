import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("velour_token");
  const [status, setStatus] = useState(token ? "checking" : "no");

  useEffect(() => {
    if (!token) return;
    axios
      .get("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setStatus(data.user?.role === "admin" ? "yes" : "no"))
      .catch(() => setStatus("no"));
  }, [token]);

  if (status === "checking")
    return <div style={{ textAlign: "center", padding: 80 }}>Loading...</div>;
  if (status === "no") return <Navigate to="/" replace />;
  return children;
};

export default AdminRoute;
