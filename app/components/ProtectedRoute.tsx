import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../../src/hooks';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const createStyles = () => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const styles = createStyles();

  // Public routes that don't require authentication
  const publicRoutes = ['/auth/signin', '/auth/signup', '/'];

  // If we're still checking auth state, show loading
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#1E6FE0" />
      </View>
    );
  }

  // If user is not authenticated and trying to access a protected route, redirect to sign in
  if (!isAuthenticated && !publicRoutes.includes(pathname)) {
    router.replace('/auth/signin');
    return null;
  }

  // If user is authenticated and trying to access auth pages, redirect to home
  if (isAuthenticated && (pathname === '/auth/signin' || pathname === '/auth/signup')) {
    router.replace('/');
    return null;
  }

  // If everything is fine, render the children
  return <>{children}</>;
};