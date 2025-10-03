import { Stack } from "expo-router";
import { useLayoutEffect } from "react";
import { useWindowDimensions } from "react-native";
import { ProtectedRoute } from "../src/components/ProtectedRoute";
import { AuthProvider } from "../src/hooks";

export default function RootLayout() {
  const { width, height } = useWindowDimensions();
  
  // Adjust navigation based on screen size
  useLayoutEffect(() => {
    // This could be used for dynamic adjustments based on screen size if needed
  }, [width, height]);

  return (
    <AuthProvider>
      <ProtectedRoute>
        <Stack screenOptions={{
          headerShown: false,
          headerBackVisible: false,
        }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="auth" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ProtectedRoute>
    </AuthProvider>
  );
}