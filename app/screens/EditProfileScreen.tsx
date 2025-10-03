import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../src/hooks";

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
    profileHeader: {
      alignItems: "center",
      marginBottom: verticalScale(30),
    },
    profilePicture: {
      width: moderateScale(100),
      height: moderateScale(100),
      borderRadius: moderateScale(50),
      backgroundColor: "#1E6FE0",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: verticalScale(15),
    },
    profilePictureText: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: moderateScale(40),
    },
    changePhotoButton: {
      padding: moderateScale(10),
    },
    changePhotoText: {
      fontSize: moderateScale(14),
      color: "#1E6FE0",
      fontWeight: "600",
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
    saveButtonContainer: {
      backgroundColor: "#1E6FE0",
      borderRadius: moderateScale(12),
      padding: moderateScale(16),
      alignItems: "center",
      marginTop: verticalScale(20),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    saveButtonTextMain: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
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

export default function EditProfileScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    username: user?.username || "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleSave = async () => {
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.username) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      // In a real implementation, you would call the API to update the profile
      console.log("Update profile with data:", formData);
      // const response = await ApiService.updateUserProfile(formData);
      Alert.alert("Success", "Profile updated successfully");
      router.back();
    } catch (error) {
      console.error("Error updating profile:", error);
      Alert.alert("Error", "Failed to update profile. Please try again.");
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
            <Text style={styles.backButtonText}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <TouchableOpacity 
            style={styles.saveButton}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Profile Picture */}
          <View style={styles.profileHeader}>
            <View style={styles.profilePicture}>
              <Text style={styles.profilePictureText}>
                {formData.fullName.charAt(0)}
              </Text>
            </View>
            <TouchableOpacity style={styles.changePhotoButton}>
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={formData.fullName}
              onChangeText={(value) => handleInputChange("fullName", value)}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={formData.username}
              onChangeText={(value) => handleInputChange("username", value)}
              placeholder="Enter your username"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(value) => handleInputChange("email", value)}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              value={formData.phone}
              onChangeText={(value) => handleInputChange("phone", value)}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
            />
          </View>

          <TouchableOpacity 
            style={styles.saveButtonContainer}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveButtonTextMain}>
              {loading ? "Saving..." : "Save Changes"}
            </Text>
          </TouchableOpacity>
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