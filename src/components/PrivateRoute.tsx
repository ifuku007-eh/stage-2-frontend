import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }: any) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}