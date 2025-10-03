import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../src/hooks";

// Responsive sizing functions using useWindowDimensions
const createResponsiveStyles = (width: number, height: number) => {
  const scale = (size: number) => (width / 375) * size;
  const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;
  const verticalScale = (size: number) => (height / 667) * size;

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: "#FFFFFF",
    },
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: moderateScale(20),
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: verticalScale(15),
    },
    logo: {
      width: moderateScale(80),
      height: moderateScale(80),
      borderRadius: moderateScale(40),
      backgroundColor: "#1E6FE0",
    },
    titleContainer: {
      alignItems: "center",
      marginBottom: verticalScale(20),
    },
    mainTitle: {
      fontSize: moderateScale(26),
      fontWeight: "700",
      color: "#000000",
      textAlign: "center",
    },
    illustrationContainer: {
      alignItems: "center",
      marginVertical: verticalScale(30),
      width: '100%',
    },
    illustration: {
      width: '100%',
      height: verticalScale(180),
      borderRadius: moderateScale(20),
    },
    subtitle: {
      fontSize: moderateScale(18),
      textAlign: "center",
      color: "#333333",
      marginBottom: verticalScale(40),
      lineHeight: moderateScale(24),
      paddingHorizontal: moderateScale(10),
    },
    registerButton: {
      backgroundColor: "#1E6FE0",
      paddingHorizontal: moderateScale(50),
      paddingVertical: verticalScale(15),
      borderRadius: moderateScale(25),
      width: "100%",
      alignItems: "center",
      marginBottom: verticalScale(20),
      elevation: 3, // Android shadow
      shadowColor: "#000", // iOS shadow
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    registerButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    signInContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    signInText: {
      color: "#666666",
      fontSize: moderateScale(14),
    },
    signInLink: {
      color: "#1E6FE0",
      fontWeight: "600",
    },
    welcomeContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: moderateScale(20),
    },
    welcomeText: {
      fontSize: moderateScale(24),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(20),
      textAlign: "center",
    },
    userFullName: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: "#000000",
      marginBottom: verticalScale(10),
      textAlign: "center",
    },
    userEmail: {
      fontSize: moderateScale(16),
      color: "#666666",
      marginBottom: verticalScale(10),
      textAlign: "center",
    },
    userPhone: {
      fontSize: moderateScale(16),
      color: "#666666",
      marginBottom: verticalScale(30),
      textAlign: "center",
    },
    signOutButton: {
      backgroundColor: "#1E6FE0",
      paddingHorizontal: moderateScale(40),
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(25),
      alignItems: "center",
    },
    signOutButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });
};

export default function Index() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { user, isLoading, signOut, isAuthenticated } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/auth/signin");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // Show loading indicator while checking auth state
  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1E6FE0" />
        </View>
      </SafeAreaView>
    );
  }

  // Show welcome screen if user is authenticated
  if (isAuthenticated && user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome, {user.fullName}!</Text>
          <Text style={styles.userFullName}>{user.fullName}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <Text style={styles.userPhone}>{user.phone}</Text>
          <TouchableOpacity 
            style={styles.signOutButton}
            onPress={handleSignOut}
          >
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Show login/signup screen if user is not authenticated
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/alora-logo.png")}
            style={styles.logo}
            contentFit="contain"
          />
        </View>
        
        <View style={styles.titleContainer}>
          <Text style={styles.mainTitle}>Alora Home Services</Text>
        </View>

        {/* Main illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require("../assets/images/Home-Services.jpg")}
            style={styles.illustration}
            contentFit="contain"
          />
        </View>

        {/* Title text */}
        <Text style={styles.subtitle}>
          Easy to your Home Service System
        </Text>

        {/* Register button */}
        <TouchableOpacity 
          style={styles.registerButton}
          onPress={() => router.push("/auth/signup")}
        >
          <Text style={styles.registerButtonText}>
            Register
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.signInContainer}
          onPress={() => router.push("/auth/signin")}
        >
          <Text style={styles.signInText}>
            Already have an account?{" "}
            <Text style={styles.signInLink}>Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}