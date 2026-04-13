import { api } from './client';

export interface User {
  id: string;
  email: string;
  name: string;
}

export const authApi = {
  register: (body: { email: string; name: string; password: string }) =>
    // backend sets httpOnly cookie; response only contains user object
    api.post<{ user: User }>('/auth/register', body).then(r => r.data),

  login: (body: { email: string; password: string }) =>
    api.post<{ user: User }>('/auth/login', body).then(r => r.data),

  logout: () =>
    api.post('/auth/logout'),

  me: () =>
    api.get<{ user: User }>('/auth/me').then(r => r.data),
};
