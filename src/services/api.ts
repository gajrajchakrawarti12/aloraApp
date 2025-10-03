import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, AUTH_ENDPOINTS, BOOKING_ENDPOINTS, FAQ_ENDPOINTS, FAVORITE_ENDPOINTS, FEEDBACK_ENDPOINTS, NOTIFICATION_ENDPOINTS, PROFESSIONAL_ENDPOINTS, REACHUS_ENDPOINTS, REVIEW_ENDPOINTS, SERVICE_ENDPOINTS, USER_ENDPOINTS } from '../../src/constants/api';

// Function to get authentication headers
const getAuthHeaders = async () => {
  const token = await AsyncStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

// Generic API request function
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = await getAuthHeaders();
  
  const config: RequestInit = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // Handle successful responses
    if (response.ok) {
      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }
      
      // If this is a login or refresh request, try to extract and store the token
      if (endpoint === AUTH_ENDPOINTS.LOGIN || endpoint === AUTH_ENDPOINTS.REFRESH) {
        // Try to extract token from response
        // Common patterns: {token: "..."}, {access_token: "..."}, {data: {token: "..."}}
        let token = null;
        
        if (data.token) {
          token = data.token;
        } else if (data.access_token) {
          token = data.access_token;
        } else if (data.data && data.data.token) {
          token = data.data.token;
        }
        
        // If we found a token, store it
        if (token) {
          await AsyncStorage.setItem('token', token);
        }
      }
      
      return data;
    }
    
    // Handle 401 Unauthorized (token expired)
    if (response.status === 401) {
      // Clear stored token and user data
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('token');
      throw new Error('Session expired. Please sign in again.');
    }
    
    // Handle error responses
    let errorMessage = 'An error occurred';
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      // If we can't parse the error response, use the status text
      errorMessage = response.statusText || errorMessage;
    }
    
    throw new Error(errorMessage);
  } catch (error) {
    // Re-throw network errors or other exceptions
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
};

// API service object
export const ApiService = {
  // Authentication endpoints (matching BACKEND_API_DOCUMENTATION.md)
  register: (fullName: string, username: string, email: string, phone: string, password: string, role: string) => 
    apiRequest(AUTH_ENDPOINTS.REGISTER, {
      method: 'POST',
      body: JSON.stringify({ fullName, username, email, phone, password, role }),
    }),

  login: (identifier: string, password: string) => 
    apiRequest(AUTH_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ identifier, password }),
    }),

  logout: async () => {
    try {
      await apiRequest(AUTH_ENDPOINTS.LOGOUT, {
        method: 'POST',
      });
    } catch (error) {
      // Ignore errors during logout API call
      console.warn('Error during logout API call:', error);
    }
    
    // Clear local storage regardless
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('token');
  },

  refresh: () => 
    apiRequest(AUTH_ENDPOINTS.REFRESH, {
      method: 'POST',
    }),

  getMe: () => apiRequest(AUTH_ENDPOINTS.ME),
  
  forgotPassword: (identifier: string) => 
    apiRequest(AUTH_ENDPOINTS.FORGOT_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    }),
    
  resetPassword: (token: string, newPassword: string) => 
    apiRequest(AUTH_ENDPOINTS.RESET_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    }),
    
  verifyEmail: (token: string) => 
    apiRequest(AUTH_ENDPOINTS.VERIFY_EMAIL, {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),

  // User endpoints
  getUserProfile: () => apiRequest(USER_ENDPOINTS.PROFILE),
  
  getUserById: (id: string) => apiRequest(`${USER_ENDPOINTS.PROFILE}/${id}`),
  
  updateUserProfile: (data: any) => 
    apiRequest(USER_ENDPOINTS.PROFILE, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    
  getUserReviews: (id: string) => apiRequest(USER_ENDPOINTS.REVIEWS.replace(':id', id)),
  
  getUserSettings: () => apiRequest(USER_ENDPOINTS.SETTINGS),
  
  updateUserSettings: (data: any) => 
    apiRequest(USER_ENDPOINTS.SETTINGS, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    
  changePassword: (currentPassword: string, newPassword: string) => 
    apiRequest(USER_ENDPOINTS.CHANGE_PASSWORD, {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Service endpoints
  getServices: () => apiRequest(SERVICE_ENDPOINTS.SERVICES),
  
  getServiceById: (id: string) => apiRequest(`${SERVICE_ENDPOINTS.SERVICES}/${id}`),
  
  createService: (data: any) => 
    apiRequest(SERVICE_ENDPOINTS.SERVICES, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  updateService: (id: string, data: any) => 
    apiRequest(`${SERVICE_ENDPOINTS.SERVICES}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    
  deleteService: (id: string) => 
    apiRequest(`${SERVICE_ENDPOINTS.SERVICES}/${id}`, {
      method: 'DELETE',
    }),

  // Professional/Provider endpoints
  getProfessionals: () => apiRequest(PROFESSIONAL_ENDPOINTS.PROFESSIONALS),
  
  getProfessionalById: (id: string) => apiRequest(PROFESSIONAL_ENDPOINTS.PROFESSIONAL_BY_ID.replace(':id', id)),

  // Booking endpoints
  getBookings: () => apiRequest(BOOKING_ENDPOINTS.BOOKINGS),
  
  getBookingById: (id: string) => apiRequest(BOOKING_ENDPOINTS.BOOKING_BY_ID.replace(':id', id)),
  
  createBooking: (data: any) => 
    apiRequest(BOOKING_ENDPOINTS.BOOKINGS, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  updateBookingStatus: (id: string, status: string) => 
    apiRequest(BOOKING_ENDPOINTS.BOOKING_STATUS.replace(':id', id), {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
    
  rateBooking: (id: string, rating: number, review: string) => 
    apiRequest(BOOKING_ENDPOINTS.BOOKING_RATING.replace(':id', id), {
      method: 'PUT',
      body: JSON.stringify({ rating, review }),
    }),

  // Review endpoints
  getReviews: (professionalId?: string) => {
    const url = professionalId 
      ? `${REVIEW_ENDPOINTS.REVIEWS}?professionalId=${professionalId}`
      : REVIEW_ENDPOINTS.REVIEWS;
    return apiRequest(url);
  },
  
  getReviewById: (id: string) => apiRequest(REVIEW_ENDPOINTS.REVIEW_BY_ID.replace(':id', id)),
  
  createReview: (data: any) => 
    apiRequest(REVIEW_ENDPOINTS.REVIEWS, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  updateReview: (id: string, data: any) => 
    apiRequest(REVIEW_ENDPOINTS.REVIEW_BY_ID.replace(':id', id), {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    
  deleteReview: (id: string) => 
    apiRequest(REVIEW_ENDPOINTS.REVIEW_BY_ID.replace(':id', id), {
      method: 'DELETE',
    }),

  // Favorite endpoints
  getFavorites: () => apiRequest(FAVORITE_ENDPOINTS.FAVORITES),
  
  addToFavorites: (professionalId: string) => 
    apiRequest(FAVORITE_ENDPOINTS.FAVORITES, {
      method: 'POST',
      body: JSON.stringify({ professionalId }),
    }),
    
  removeFromFavorites: (professionalId: string) => 
    apiRequest(FAVORITE_ENDPOINTS.FAVORITE_BY_ID.replace(':professionalId', professionalId), {
      method: 'DELETE',
    }),
    
  isFavorite: (professionalId: string) => 
    apiRequest(FAVORITE_ENDPOINTS.FAVORITE_BY_ID.replace(':professionalId', professionalId)),

  // Notification endpoints
  getNotifications: () => apiRequest(NOTIFICATION_ENDPOINTS.NOTIFICATIONS),
  
  markNotificationAsRead: (id: string) => 
    apiRequest(NOTIFICATION_ENDPOINTS.NOTIFICATION_READ.replace(':id', id), {
      method: 'PUT',
    }),
    
  markAllNotificationsAsRead: () => 
    apiRequest(NOTIFICATION_ENDPOINTS.NOTIFICATIONS_READ_ALL, {
      method: 'PUT',
    }),

  // FAQ endpoints
  getFAQs: () => apiRequest(FAQ_ENDPOINTS.FAQS),
  
  getFAQById: (id: string) => apiRequest(FAQ_ENDPOINTS.FAQ_BY_ID.replace(':id', id)),

  // Feedback endpoints
  submitFeedback: (data: any) => 
    apiRequest(FEEDBACK_ENDPOINTS.FEEDBACK, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  getFeedback: () => apiRequest(FEEDBACK_ENDPOINTS.FEEDBACK),
  
  getFeedbackById: (id: string) => apiRequest(FEEDBACK_ENDPOINTS.FEEDBACK_BY_ID.replace(':id', id)),

  // Reach Us endpoints
  submitContactForm: (data: any) => 
    apiRequest(REACHUS_ENDPOINTS.REACHUS, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Generic GET request
  get: (endpoint: string) => apiRequest(endpoint),

  // Generic POST request
  post: (endpoint: string, data: any) => 
    apiRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Generic PUT request
  put: (endpoint: string, data: any) => 
    apiRequest(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Generic DELETE request
  delete: (endpoint: string) => 
    apiRequest(endpoint, {
      method: 'DELETE',
    }),
};