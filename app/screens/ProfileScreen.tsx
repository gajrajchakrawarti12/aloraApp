import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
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
    placeholder: {
      width: moderateScale(40),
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
    userName: {
      fontSize: moderateScale(24),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(5),
    },
    userEmail: {
      fontSize: moderateScale(16),
      color: "#666666",
      marginBottom: verticalScale(5),
    },
    userPhone: {
      fontSize: moderateScale(16),
      color: "#666666",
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
    menuItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: verticalScale(15),
      borderBottomWidth: 1,
      borderBottomColor: "#E0E0E0",
    },
    menuItemText: {
      fontSize: moderateScale(16),
      color: "#000000",
    },
    menuItemIcon: {
      color: "#666666",
    },
    signOutButton: {
      backgroundColor: "#FF3B30",
      paddingHorizontal: moderateScale(30),
      paddingVertical: verticalScale(15),
      borderRadius: moderateScale(12),
      alignItems: "center",
      marginTop: verticalScale(20),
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
    errorContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: moderateScale(20),
    },
    errorText: {
      fontSize: moderateScale(16),
      color: "#FF0000",
      textAlign: "center",
    },
    retryButton: {
      backgroundColor: "#1E6FE0",
      paddingHorizontal: moderateScale(30),
      paddingVertical: verticalScale(10),
      borderRadius: moderateScale(8),
      marginTop: verticalScale(15),
    },
    retryButtonText: {
      color: "#FFFFFF",
      fontWeight: "600",
    },
  });
};

export default function ProfileScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const menuItems = [
    { id: "bookings", title: "My Bookings", icon: ">" },
    { id: "favorites", title: "Favorites", icon: ">" },
    { id: "reviews", title: "My Reviews", icon: ">" },
    { id: "notifications", title: "Notifications", icon: ">" },
    { id: "settings", title: "Settings", icon: ">" },
  ];

  const handleMenuItemPress = (itemId: string) => {
    switch (itemId) {
      case "bookings":
        console.log("Navigate to bookings screen");
        break;
      case "favorites":
        console.log("Navigate to favorites screen");
        break;
      case "reviews":
        console.log("Navigate to reviews screen");
        break;
      case "notifications":
        console.log("Navigate to notifications screen");
        break;
      case "settings":
        console.log("Navigate to settings screen");
        break;
      default:
        console.log("Menu item pressed:", itemId);
    }
  };

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await signOut();
      router.replace("/auth/signin");
    } catch (err) {
      setError("Failed to sign out. Please try again.");
      console.error("Error signing out:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1E6FE0" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => setError(null)}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content}>
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={styles.profilePicture}>
              <Text style={styles.profilePictureText}>
                {user?.fullName?.charAt(0) || "U"}
              </Text>
            </View>
            <Text style={styles.userName}>{user?.fullName || "User"}</Text>
            <Text style={styles.userEmail}>{user?.email || "No email"}</Text>
            <Text style={styles.userPhone}>{user?.phone || "No phone"}</Text>
          </View>

          {/* Menu Items */}
          <View style={styles.section}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => handleMenuItemPress(item.id)}
              >
                <Text style={styles.menuItemText}>{item.title}</Text>
                <Text style={styles.menuItemIcon}>{item.icon}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity 
            style={styles.signOutButton}
            onPress={handleSignOut}
          >
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}