import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { setUser, clearUser } from '../store/authSlice';
import { authApi } from '../api/auth';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const { user, hydrated } = useSelector((s: RootState) => s.auth);

  useEffect(() => {
    // on first mount, try to rehydrate user from the httpOnly cookie via /auth/me
    if (!hydrated) {
      authApi.me()
        .then(data => dispatch(setUser(data.user)))
        .catch(() => dispatch(clearUser()));
    }
  }, [hydrated, dispatch]);

  // still checking the cookie — show nothing (avoids flash of login page)
  if (!hydrated) return null;

  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
