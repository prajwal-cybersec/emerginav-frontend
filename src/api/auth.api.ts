import api from './axios';
import type { User } from '../types';

export function loginWithGoogle() {
  window.location.href = 'https://emerginav.onrender.com/api/auth/google';
}

export async function getCurrentUser() {
  const response = await api.get<{ user: User }>('/auth/me');
  return response.data.user;
}

export function logout() {
  localStorage.removeItem('emerginav_token');
  window.location.href = '/';
}