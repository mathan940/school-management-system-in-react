import { Navigate } from "react-router-dom";

export default function LogoutPage({ onLogout }) {
  
  onLogout();

  
  return <Navigate to="/" replace />;
}
