import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { setUser, clearUser } from '../store/authSlice';
import { authApi } from '../api/auth';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, hydrated } = useSelector((s: RootState) => s.auth);

  async function login(email: string, password: string) {
    const data = await authApi.login({ email, password });
    // backend set the httpOnly cookie; we only store the user object in Redux
    dispatch(setUser(data.user));
    return data;
  }

  async function register(email: string, name: string, password: string) {
    const data = await authApi.register({ email, name, password });
    dispatch(setUser(data.user));
    return data;
  }

  async function signOut() {
    await authApi.logout();   // clears the httpOnly cookie server-side
    dispatch(clearUser());
  }

  return { user, hydrated, isAuthenticated: !!user, login, register, signOut };
}
