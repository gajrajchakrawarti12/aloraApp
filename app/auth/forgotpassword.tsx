import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
    sendButton: {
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
    sendButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    backButtonContainer: {
      alignItems: "center",
      marginTop: verticalScale(20),
      marginBottom: verticalScale(30),
    },
    backText: {
      color: "#666666",
      fontSize: moderateScale(14),
    },
    backLink: {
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
  });
};

export default function ForgotPasswordScreen() {
  const [identifier, setIdentifier] = useState("");
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendResetLink = async () => {
    // Basic validation
    if (!identifier) {
      Alert.alert("Error", "Please enter your email, username, or phone number");
      return;
    }

    try {
      setIsLoading(true);
      // In a real implementation, you would call the API to send reset link
      console.log("Send reset link to:", identifier);
      // const response = await ApiService.forgotPassword(identifier);
      Alert.alert(
        "Success", 
        "If your account exists, you will receive a password reset link shortly.",
        [{ text: "OK", onPress: () => router.replace("/auth/signin") }]
      );
    } catch (error) {
      console.error("Error sending reset link:", error);
      Alert.alert("Error", "Failed to send reset link. Please try again.");
    } finally {
      setIsLoading(false);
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

          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>Enter your email, username, or phone number to receive a reset link</Text>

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
                keyboardType="email-address"
              />
            </View>

            <TouchableOpacity 
              style={styles.sendButton} 
              onPress={handleSendResetLink}
              disabled={isLoading}
            >
              <Text style={styles.sendButtonText}>
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.backButtonContainer}>
            <Text style={styles.backText}>
              Remember your password?{" "}
              <Text style={styles.backLink} onPress={() => router.replace("/auth/signin")}>
                Back to Sign In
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