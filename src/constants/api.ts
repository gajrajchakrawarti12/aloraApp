export const API_BASE_URL = 'http://10.186.236.2:5000/api'; // Replace with your actual API URL

export const AUTH_ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  ME: '/auth/me',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/_/users/verify-email',
} as const;

export const USER_ENDPOINTS = {
  PROFILE: '/user',
  SETTINGS: '/user/settings',
  CHANGE_PASSWORD: '/user/change-password',
  REVIEWS: '/user/:id/reviews',
} as const;

export const SERVICE_ENDPOINTS = {
  SERVICES: '/services',
} as const;

export const BOOKING_ENDPOINTS = {
  BOOKINGS: '/booking',
  BOOKING_BY_ID: '/booking/:id',
  BOOKING_STATUS: '/booking/:id/status',
  BOOKING_RATING: '/booking/:id/rating',
} as const;

export const REVIEW_ENDPOINTS = {
  REVIEWS: '/review',
  REVIEW_BY_ID: '/review/:id',
} as const;

export const FAVORITE_ENDPOINTS = {
  FAVORITES: '/favorite',
  FAVORITE_BY_ID: '/favorite/:professionalId',
} as const;

export const NOTIFICATION_ENDPOINTS = {
  NOTIFICATIONS: '/notification',
  NOTIFICATION_READ: '/notification/:id/read',
  NOTIFICATIONS_READ_ALL: '/notification/read-all',
} as const;

export const FAQ_ENDPOINTS = {
  FAQS: '/faq',
  FAQ_BY_ID: '/faq/:id',
} as const;

export const FEEDBACK_ENDPOINTS = {
  FEEDBACK: '/feedback',
  FEEDBACK_BY_ID: '/feedback/:id',
} as const;

export const REACHUS_ENDPOINTS = {
  REACHUS: '/reachus',
  REACHUS_BY_ID: '/reachus/:id',
} as const;

export const PROFESSIONAL_ENDPOINTS = {
  PROFESSIONALS: '/_/users',
  PROFESSIONAL_BY_ID: '/_/users/:id',
} as const;