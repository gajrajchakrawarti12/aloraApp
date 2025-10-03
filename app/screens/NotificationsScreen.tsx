import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Notification } from "../../src/types";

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
    markAllButton: {
      padding: moderateScale(10),
    },
    markAllButtonText: {
      fontSize: moderateScale(14),
      color: "#1E6FE0",
      fontWeight: "600",
    },
    content: {
      flex: 1,
      padding: moderateScale(20),
    },
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(15),
    },
    notificationCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      marginBottom: verticalScale(15),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      borderLeftWidth: moderateScale(4),
    },
    notificationHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: verticalScale(10),
    },
    notificationTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#000000",
      flex: 1,
    },
    notificationTime: {
      fontSize: moderateScale(12),
      color: "#666666",
    },
    notificationMessage: {
      fontSize: moderateScale(14),
      color: "#666666",
      lineHeight: moderateScale(20),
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
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: moderateScale(20),
    },
    emptyText: {
      fontSize: moderateScale(16),
      color: "#666666",
      textAlign: "center",
    },
  });
};

export default function NotificationsScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, we'll create mock notifications since we don't have the actual API endpoint
      // In a real implementation, you would fetch the notifications from the API
      const mockNotifications: Notification[] = [
        {
          id: "1",
          userId: "user1",
          title: "Booking Confirmed",
          message: "Your booking for plumbing service has been confirmed.",
          type: "success",
          isRead: false,
          createdAt: "2023-06-01T10:00:00Z"
        },
        {
          id: "2",
          userId: "user1",
          title: "New Review",
          message: "John Smith left a review for your service.",
          type: "info",
          isRead: true,
          createdAt: "2023-06-02T14:30:00Z"
        },
        {
          id: "3",
          userId: "user1",
          title: "Booking Reminder",
          message: "Your electrical service booking is scheduled for tomorrow.",
          type: "warning",
          isRead: false,
          createdAt: "2023-06-03T09:15:00Z"
        }
      ];
      setNotifications(mockNotifications);
    } catch (err) {
      setError("Failed to load notifications. Please try again.");
      console.error("Error fetching notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      // In a real implementation, you would call the API to mark all notifications as read
      console.log("Mark all notifications as read");
      // Update the local state
      setNotifications(notifications.map(notification => ({
        ...notification,
        isRead: true
      })));
    } catch (err) {
      console.error("Error marking notifications as read:", err);
    }
  };

  const getNotificationStyle = (type: string, isRead: boolean) => {
    let borderLeftColor = '#CCCCCC';
    
    if (!isRead) {
      switch (type) {
        case 'info':
          borderLeftColor = '#1E6FE0';
          break;
        case 'success':
          borderLeftColor = '#32CD32';
          break;
        case 'warning':
          borderLeftColor = '#FFA500';
          break;
        case 'error':
          borderLeftColor = '#FF0000';
          break;
      }
    }
    
    return {
      ...styles.notificationCard,
      borderLeftColor,
      opacity: isRead ? 0.7 : 1
    };
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <View style={getNotificationStyle(item.type, item.isRead)}>
      <View style={styles.notificationHeader}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationTime}>{formatTime(item.createdAt)}</Text>
      </View>
      <Text style={styles.notificationMessage}>{item.message}</Text>
    </View>
  );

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
          <TouchableOpacity style={styles.retryButton} onPress={fetchNotifications}>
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
          <Text style={styles.headerTitle}>Notifications</Text>
          {notifications.some(notification => !notification.isRead) && (
            <TouchableOpacity 
              style={styles.markAllButton}
              onPress={handleMarkAllAsRead}
            >
              <Text style={styles.markAllButtonText}>Mark All Read</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Recent Notifications</Text>
          {notifications.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>You don&apos;t have any notifications yet.</Text>
            </View>
          ) : (
            <FlatList
              data={notifications}
              renderItem={renderNotification}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}