import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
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
    headerTitle: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: "#000000",
    },
    content: {
      flex: 1,
      padding: moderateScale(20),
    },
    statsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: verticalScale(30),
    },
    statCard: {
      width: '48%',
      backgroundColor: "#FFFFFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      marginBottom: verticalScale(15),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    statTitle: {
      fontSize: moderateScale(14),
      color: "#666666",
      marginBottom: verticalScale(5),
    },
    statValue: {
      fontSize: moderateScale(24),
      fontWeight: "700",
      color: "#1E6FE0",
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

export default function AdminDashboardScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [stats, setStats] = useState({
    users: 124,
    services: 18,
    bookings: 87,
    reviews: 63,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      // In a real implementation, you would fetch stats from the API
      // For now, we'll use mock data
      setTimeout(() => {
        setStats({
          users: 124,
          services: 18,
          bookings: 87,
          reviews: 63,
        });
        setLoading(false);
      }, 1000);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setLoading(false);
    }
  };

  const menuItems = [
    { id: "users", title: "Manage Users", icon: ">" },
    { id: "services", title: "Manage Services", icon: ">" },
    { id: "bookings", title: "View All Bookings", icon: ">" },
    { id: "reviews", title: "Manage Reviews", icon: ">" },
    { id: "feedback", title: "View Feedback", icon: ">" },
    { id: "settings", title: "System Settings", icon: ">" },
  ];

  const handleMenuItemPress = (itemId: string) => {
    switch (itemId) {
      case "users":
        console.log("Manage users");
        break;
      case "services":
        console.log("Manage services");
        break;
      case "bookings":
        console.log("View all bookings");
        break;
      case "reviews":
        console.log("Manage reviews");
        break;
      case "feedback":
        console.log("View feedback");
        break;
      case "settings":
        console.log("System settings");
        break;
      default:
        console.log("Menu item pressed:", itemId);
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
        </View>

        <View style={styles.content}>
          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statTitle}>Total Users</Text>
              <Text style={styles.statValue}>{stats.users}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statTitle}>Services</Text>
              <Text style={styles.statValue}>{stats.services}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statTitle}>Bookings</Text>
              <Text style={styles.statValue}>{stats.bookings}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statTitle}>Reviews</Text>
              <Text style={styles.statValue}>{stats.reviews}</Text>
            </View>
          </View>

          {/* Menu Items */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Management</Text>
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
        </View>
      </View>
    </SafeAreaView>
  );
}