import axios from 'axios';
import { store } from '../store';
import { clearUser } from '../store/authSlice';

// Single origin - same domain as backend, API routes prefixed with /api
export const api = axios.create({
  baseURL: '/api',
  // send the httpOnly cookie on every request
  withCredentials: true,
});

// auto-logout on 401 — cookie expired or invalid
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) store.dispatch(clearUser());
    return Promise.reject(err);
  }
);
