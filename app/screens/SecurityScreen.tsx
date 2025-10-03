import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from "react-native";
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
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: moderateScale(20),
      paddingTop: verticalScale(10),
      paddingBottom: verticalScale(10),
      backgroundColor: "#FFFFFF",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },
    backButton: {
      padding: moderateScale(10),
    },
    backButtonText: {
      fontSize: moderateScale(16),
      color: "#1E6FE0",
      fontWeight: "600",
    },
    headerTitle: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: "#000000",
    },
    saveButton: {
      padding: moderateScale(10),
    },
    saveButtonText: {
      fontSize: moderateScale(16),
      color: "#1E6FE0",
      fontWeight: "600",
    },
    content: {
      flex: 1,
      padding: moderateScale(20),
    },
    section: {
      marginBottom: verticalScale(30),
    },
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(15),
    },
    formGroup: {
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
    changePasswordButton: {
      backgroundColor: "#1E6FE0",
      borderRadius: moderateScale(12),
      padding: moderateScale(16),
      alignItems: "center",
      marginTop: verticalScale(10),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    changePasswordButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    biometricContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: verticalScale(15),
      borderBottomWidth: 1,
      borderBottomColor: "#E0E0E0",
    },
    biometricText: {
      fontSize: moderateScale(16),
      color: "#000000",
    },
    switch: {
      transform: [{ scaleX: moderateScale(1) }, { scaleY: verticalScale(1) }],
    },
    loadingContainer: {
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

export default function SecurityScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  // const {} = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    // Basic validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    // Password validation
    if (newPassword.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "New passwords do not match");
      return;
    }

    try {
      setLoading(true);
      // In a real implementation, you would call the API to change the password
      console.log("Change password with data:", { currentPassword, newPassword });
      // const response = await ApiService.changePassword(currentPassword, newPassword);
      Alert.alert("Success", "Password changed successfully");
      
      // Clear form fields
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Error changing password:", error);
      Alert.alert("Error", "Failed to change password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Security</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content}>
          {/* Change Password Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Change Password</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Current Password</Text>
              <TextInput
                style={styles.input}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                placeholder="Enter current password"
                secureTextEntry
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>New Password</Text>
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Enter new password"
                secureTextEntry
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Confirm New Password</Text>
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm new password"
                secureTextEntry
              />
            </View>

            <TouchableOpacity 
              style={styles.changePasswordButton}
              onPress={handleChangePassword}
              disabled={loading}
            >
              <Text style={styles.changePasswordButtonText}>
                {loading ? "Changing..." : "Change Password"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Biometric Authentication Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Biometric Authentication</Text>
            
            <View style={styles.biometricContainer}>
              <Text style={styles.biometricText}>Use Biometric Authentication</Text>
              <Switch
                style={styles.switch}
                trackColor={{ false: "#767577", true: "#1E6FE0" }}
                thumbColor={biometricEnabled ? "#f4f3f4" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={setBiometricEnabled}
                value={biometricEnabled}
              />
            </View>
          </View>
        </ScrollView>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1E6FE0" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}