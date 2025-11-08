import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  // Evitar dependencia de authService para mitigar problemas de exportación/caché
  const isAuthenticated = !!localStorage.getItem('access_token');
  let usuario = null;
  try {
    const raw = localStorage.getItem('usuario');
    usuario = raw ? JSON.parse(raw) : null;
  } catch {
    usuario = null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(usuario?.rol)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
