export const API_BASE_URL = 'http://localhost:5000'; // Replace with your actual API URL

export const AUTH_ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  ME: '/auth/me',
} as const;

export const USER_ENDPOINTS = {
  PROFILE: '/user/profile',
  SETTINGS: '/user/settings',
  CHANGE_PASSWORD: '/user/change-password',
} as const;

export const SERVICE_ENDPOINTS = {
  SERVICES: '/services',
} as const;

export const BOOKING_ENDPOINTS = {
  BOOKINGS: '/bookings',
} as const;