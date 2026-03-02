import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from "../contexts/AuthContext";

export default function ProtectedRoutes({ children }) {
  const { UserToken } = useContext(AuthContext);

  const isLoggedIn = !!UserToken;

  if (!isLoggedIn) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}