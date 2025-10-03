import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Switch, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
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
    headerTitle: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: "#000000",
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
    settingItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: verticalScale(15),
      borderBottomWidth: 1,
      borderBottomColor: "#E0E0E0",
    },
    settingText: {
      fontSize: moderateScale(16),
      color: "#000000",
    },
    settingSubtext: {
      fontSize: moderateScale(14),
      color: "#666666",
      marginTop: verticalScale(3),
    },
    switch: {
      transform: [{ scaleX: moderateScale(1) }, { scaleY: verticalScale(1) }],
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
    versionText: {
      textAlign: "center",
      fontSize: moderateScale(14),
      color: "#666666",
      marginTop: verticalScale(30),
    },
  });
};

export default function SettingsScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { signOut } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const generalSettings = [
    { id: "notifications", title: "Notifications", subtext: "Enable or disable notifications" },
    { id: "darkMode", title: "Dark Mode", subtext: "Switch to dark theme" },
    { id: "language", title: "Language", subtext: "Select your preferred language" },
  ];

  const accountSettings = [
    { id: "profile", title: "Edit Profile", subtext: "Update your personal information" },
    { id: "security", title: "Security", subtext: "Change password and security settings" },
    { id: "privacy", title: "Privacy", subtext: "Manage your privacy settings" },
  ];

  const supportSettings = [
    { id: "help", title: "Help & Support", subtext: "Get help with using the app" },
    { id: "feedback", title: "Send Feedback", subtext: "Tell us what you think" },
    { id: "about", title: "About", subtext: "Learn more about Alora" },
  ];

  const handleSettingPress = (settingId: string) => {
    switch (settingId) {
      case "notifications":
        setNotificationsEnabled(!notificationsEnabled);
        break;
      case "darkMode":
        setDarkModeEnabled(!darkModeEnabled);
        break;
      case "language":
        console.log("Change language");
        break;
      case "profile":
        console.log("Navigate to edit profile screen");
        break;
      case "security":
        console.log("Navigate to security screen");
        break;
      case "privacy":
        console.log("Privacy settings");
        break;
      case "help":
        console.log("Help & Support");
        break;
      case "feedback":
        console.log("Navigate to feedback screen");
        break;
      case "about":
        console.log("About");
        break;
      default:
        console.log("Setting pressed:", settingId);
    }
  };

  const handleSignOut = async () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Sign Out", 
          style: "destructive",
          onPress: async () => {
            try {
              await signOut();
              router.replace("/auth/signin");
            } catch (error) {
              console.error("Error signing out:", error);
            }
          }
        }
      ]
    );
  };

  const renderSettingItem = (item: any, index: number, isLast: boolean) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.settingItem,
        !isLast && { borderBottomWidth: 1, borderBottomColor: "#E0E0E0" }
      ]}
      onPress={() => handleSettingPress(item.id)}
    >
      <View>
        <Text style={styles.settingText}>{item.title}</Text>
        <Text style={styles.settingSubtext}>{item.subtext}</Text>
      </View>
      {item.id === "notifications" && (
        <Switch
          style={styles.switch}
          trackColor={{ false: "#767577", true: "#1E6FE0" }}
          thumbColor={notificationsEnabled ? "#f4f3f4" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={setNotificationsEnabled}
          value={notificationsEnabled}
        />
      )}
      {item.id === "darkMode" && (
        <Switch
          style={styles.switch}
          trackColor={{ false: "#767577", true: "#1E6FE0" }}
          thumbColor={darkModeEnabled ? "#f4f3f4" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={setDarkModeEnabled}
          value={darkModeEnabled}
        />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        <View style={styles.content}>
          {/* General Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>General</Text>
            {generalSettings.map((item, index) => 
              renderSettingItem(item, index, index === generalSettings.length - 1)
            )}
          </View>

          {/* Account Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            {accountSettings.map((item, index) => 
              renderSettingItem(item, index, index === accountSettings.length - 1)
            )}
          </View>

          {/* Support Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            {supportSettings.map((item, index) => 
              renderSettingItem(item, index, index === supportSettings.length - 1)
            )}
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity 
            style={styles.signOutButton}
            onPress={handleSignOut}
          >
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>

          {/* Version */}
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}