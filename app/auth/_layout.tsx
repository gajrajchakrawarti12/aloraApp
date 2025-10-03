import { Stack } from "expo-router";
import { useLayoutEffect } from "react";
import { useWindowDimensions } from "react-native";

export default function AuthLayout() {
  const { width, height } = useWindowDimensions();
  
  // Adjust navigation based on screen size
  useLayoutEffect(() => {
    // This could be used for dynamic adjustments based on screen size if needed
  }, [width, height]);

  return (
    <Stack screenOptions={{
      headerShown: false,
      headerBackVisible: false,
      contentStyle: {
        backgroundColor: "#FFFFFF",
      },
    }}>
      <Stack.Screen name="signin" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}