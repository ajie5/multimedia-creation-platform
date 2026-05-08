import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

const OWNER_EMAIL = '1759277918@qq.com';

export function ProtectedRoute() {
  const location = useLocation();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const user = useAppSelector((state) => state.auth.user);

  if (!accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user && user.email !== OWNER_EMAIL) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}
