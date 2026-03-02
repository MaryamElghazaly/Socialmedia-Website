import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function ProtectedAuthRoutes({ children }) {

  const { UserToken } = useContext(AuthContext);

  const isLoggedIn = !!UserToken;

  return (
    <>
      {isLoggedIn ? <Navigate to="/feed" replace /> : children}
    </>
  )
}