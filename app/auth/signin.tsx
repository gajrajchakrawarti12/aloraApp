import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../src/hooks";
import { validateIdentifier, validatePassword } from "../../src/utils/validation";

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
      backgroundColor: "#FFFFFF",
    },
    scrollContainer: {
      flexGrow: 1,
      justifyContent: "center",
      padding: moderateScale(20),
      paddingTop: verticalScale(60),
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: verticalScale(30),
    },
    logo: {
      width: moderateScale(80),
      height: moderateScale(80),
      borderRadius: moderateScale(40),
      backgroundColor: "#1E6FE0",
    },
    title: {
      fontSize: moderateScale(28),
      fontWeight: "700",
      color: "#000000",
      textAlign: "center",
      marginBottom: verticalScale(8),
    },
    subtitle: {
      fontSize: moderateScale(16),
      color: "#666666",
      textAlign: "center",
      marginBottom: verticalScale(40),
    },
    form: {
      width: "100%",
    },
    inputContainer: {
      marginBottom: verticalScale(20),
    },
    label: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#333333",
      marginBottom: verticalScale(8),
    },
    input: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
    },
    forgotPasswordButton: {
      alignSelf: "flex-end",
      marginBottom: verticalScale(25),
    },
    forgotPasswordText: {
      color: "#1E6FE0",
      fontSize: moderateScale(14),
      fontWeight: "600",
    },
    signInButton: {
      backgroundColor: "#1E6FE0",
      borderRadius: moderateScale(12),
      padding: moderateScale(16),
      alignItems: "center",
      marginBottom: verticalScale(20),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    signInButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    signUpContainer: {
      alignItems: "center",
      marginTop: verticalScale(20),
      marginBottom: verticalScale(30),
    },
    signUpText: {
      color: "#666666",
      fontSize: moderateScale(14),
    },
    signUpLink: {
      color: "#1E6FE0",
      fontWeight: "600",
    },
    loadingIndicator: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(255, 255, 255, 0.8)",
    },
    identifierTypeText: {
      fontSize: moderateScale(12),
      color: "#666666",
      marginTop: verticalScale(5),
      fontStyle: "italic",
    },
  });
};

export default function SignInScreen() {
  const [identifier, setIdentifier] = useState(""); // Can be email, username, or phone
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { signIn, isLoading } = useAuth();

  const handleSignIn = async () => {
    // Basic validation
    if (!identifier || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    // Validate identifier format
    const identifierType = validateIdentifier(identifier);
    if (identifierType === 'unknown') {
      Alert.alert("Error", "Please enter a valid email, username, or phone number");
      return;
    }

    // Password validation
    if (!validatePassword(password)) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    try {
      await signIn(identifier, password);
      router.replace("/");
    } catch {
      Alert.alert("Error", "Failed to sign in. Please try again.");
    }
  };

  const identifierType = validateIdentifier(identifier);
  const getIdentifierTypeText = () => {
    switch (identifierType) {
      case 'email': return 'Email detected';
      case 'phone': return 'Phone number detected';
      case 'username': return 'Username detected';
      default: return 'Enter email, username, or phone';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/alora-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email/Username/Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email, username, or phone"
                value={identifier}
                onChangeText={setIdentifier}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
                keyboardType={identifierType === 'phone' ? 'phone-pad' : 'default'}
              />
              <Text style={styles.identifierTypeText}>{getIdentifierTypeText()}</Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            <TouchableOpacity 
              style={styles.forgotPasswordButton}
              onPress={() => router.push("./forgotpassword")}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.signInButton} 
              onPress={handleSignIn}
              disabled={isLoading}
            >
              <Text style={styles.signInButtonText}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>
              Don&apos;t have an account?{" "}
              <Text style={styles.signUpLink} onPress={() => router.push("/auth/signup")}>
                Sign Up
              </Text>
            </Text>
          </View>
        </ScrollView>
        
        {isLoading && (
          <View style={styles.loadingIndicator}>
            <ActivityIndicator size="large" color="#1E6FE0" />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}