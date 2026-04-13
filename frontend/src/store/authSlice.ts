import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../api/auth';

interface AuthState {
  // token is NEVER stored in JS — it lives in the httpOnly cookie only
  user: User | null;
  // tracks whether we've attempted to rehydrate from /auth/me on load
  hydrated: boolean;
}

const initialState: AuthState = {
  user:     null,
  hydrated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user     = action.payload;
      state.hydrated = true;
    },
    clearUser(state) {
      state.user     = null;
      state.hydrated = true;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
