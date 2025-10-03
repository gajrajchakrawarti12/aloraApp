import { ApiService } from './api';

// Authentication service
export const AuthService = {
  // Sign in with email/username/phone and password (matching BACKEND_API_DOCUMENTATION.md)
  signIn: async (identifier: string, password: string) => {
    try {
      const response = await ApiService.login(identifier, password);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Sign up with full registration details (matching BACKEND_API_DOCUMENTATION.md)
  signUp: async (fullName: string, username: string, email: string, phone: string, password: string, role: string) => {
    try {
      const response = await ApiService.register(fullName, username, email, phone, password, role);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Sign out (matching BACKEND_API_DOCUMENTATION.md)
  signOut: async () => {
    try {
      await ApiService.logout();
      return true;
    } catch (error) {
      console.warn('Error during logout API call:', error);
      // Still clear local data even if API call fails
      return true;
    }
  },

  // Get current user profile (matching BACKEND_API_DOCUMENTATION.md)
  getProfile: async () => {
    try {
      const response = await ApiService.getMe();
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (data: any) => {
    try {
      const response = await ApiService.updateUserProfile(data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string) => {
    try {
      const response = await ApiService.post('/user/change-password', {
        currentPassword,
        newPassword,
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Forgot password
  forgotPassword: async (identifier: string) => {
    try {
      const response = await ApiService.post('/auth/forgot-password', { identifier });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Reset password
  resetPassword: async (token: string, newPassword: string) => {
    try {
      const response = await ApiService.post('/auth/reset-password', {
        token,
        newPassword,
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
};