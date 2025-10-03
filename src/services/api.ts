import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, AUTH_ENDPOINTS, BOOKING_ENDPOINTS, SERVICE_ENDPOINTS, USER_ENDPOINTS } from '../../src/constants/api';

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

  // User endpoints
  getUserProfile: () => apiRequest(USER_ENDPOINTS.PROFILE),
  
  updateUserProfile: (data: any) => 
    apiRequest(USER_ENDPOINTS.PROFILE, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Service endpoints (example)
  getServices: () => apiRequest(SERVICE_ENDPOINTS.SERVICES),
  
  getServiceById: (id: string) => apiRequest(`${SERVICE_ENDPOINTS.SERVICES}/${id}`),
  
  createService: (data: any) => 
    apiRequest(SERVICE_ENDPOINTS.SERVICES, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Booking endpoints (example)
  getBookings: () => apiRequest(BOOKING_ENDPOINTS.BOOKINGS),
  
  createBooking: (data: any) => 
    apiRequest(BOOKING_ENDPOINTS.BOOKINGS, {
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