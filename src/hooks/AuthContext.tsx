import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { AuthService } from '../../src/services/authService';
import { User } from '../../src/types';

// Define AuthContextType
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (identifier: string, password: string) => Promise<void>;
  signUp: (fullName: string, username: string, email: string, phone: string, password: string, role: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in when app starts
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const storedToken = await AsyncStorage.getItem('token');
        
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const signIn = async (identifier: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await AuthService.signIn(identifier, password);
      // According to BACKEND_API_DOCUMENTATION.md, login response is:
      // {msg: "Login successful", user: {...}}
      // Note: The documentation doesn't specify where the token is returned
      // We'll need to extract it from the response or headers if available
      const userData = response.user;
      
      // Try to extract token from response or use a placeholder
      // In a real implementation, you would get this from the actual API response
      let token = 'dummy-token';
      
      // If your backend returns the token in the response, extract it here
      // For example, if the response is {msg: "Login successful", user: {...}, token: "xyz"}
      if (response.token) {
        token = response.token;
      }
      
      setUser(userData);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('token', token);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (fullName: string, username: string, email: string, phone: string, password: string, role: string) => {
    setIsLoading(true);
    try {
      const response = await AuthService.signUp(fullName, username, email, phone, password, role);
      // According to BACKEND_API_DOCUMENTATION.md, register response is:
      // {msg: "User registered successfully"}
      console.log('Sign up response:', response);
      // After successful sign up, you might want to automatically sign in the user
      // or redirect them to the sign in page
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign up');
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await AuthService.signOut();
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signOut,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};