import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Booking } from "../../src/types";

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
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(15),
    },
    bookingCard: {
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
    bookingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: verticalScale(10),
    },
    bookingService: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#000000",
    },
    bookingStatus: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      paddingHorizontal: moderateScale(10),
      paddingVertical: verticalScale(2),
      borderRadius: moderateScale(8),
    },
    bookingDate: {
      fontSize: moderateScale(14),
      color: "#666666",
      marginBottom: verticalScale(5),
    },
    bookingProfessional: {
      fontSize: moderateScale(14),
      color: "#666666",
      marginBottom: verticalScale(10),
    },
    bookingAddress: {
      fontSize: moderateScale(14),
      color: "#666666",
      marginBottom: verticalScale(10),
    },
    bookingActions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    actionButton: {
      backgroundColor: "#1E6FE0",
      paddingHorizontal: moderateScale(15),
      paddingVertical: verticalScale(8),
      borderRadius: moderateScale(8),
      marginLeft: moderateScale(10),
    },
    actionButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(14),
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

export default function BookingsScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, we'll create mock bookings since we don't have the actual API endpoint
      // In a real implementation, you would fetch the bookings from the API
      const mockBookings: Booking[] = [
        {
          id: "1",
          userId: "user1",
          professionalId: "prof1",
          service: {
            id: "service1",
            title: "Plumbing Service",
            description: "Fix leaky faucet",
            category: "Home Services"
          },
          date: "2023-06-15",
          time: "10:00 AM",
          address: "123 Main St, City, State",
          status: "confirmed",
          createdAt: "2023-06-01",
          updatedAt: "2023-06-01"
        },
        {
          id: "2",
          userId: "user1",
          professionalId: "prof2",
          service: {
            id: "service2",
            title: "Electrical Service",
            description: "Fix wiring issue",
            category: "Home Services"
          },
          date: "2023-06-20",
          time: "2:00 PM",
          address: "123 Main St, City, State",
          status: "pending",
          createdAt: "2023-06-02",
          updatedAt: "2023-06-02"
        }
      ];
      setBookings(mockBookings);
    } catch (err) {
      setError("Failed to load bookings. Please try again.");
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return { ...styles.bookingStatus, backgroundColor: '#FFA500', color: '#FFFFFF' };
      case 'confirmed':
        return { ...styles.bookingStatus, backgroundColor: '#1E6FE0', color: '#FFFFFF' };
      case 'completed':
        return { ...styles.bookingStatus, backgroundColor: '#32CD32', color: '#FFFFFF' };
      case 'cancelled':
        return { ...styles.bookingStatus, backgroundColor: '#FF0000', color: '#FFFFFF' };
      case 'rejected':
        return { ...styles.bookingStatus, backgroundColor: '#808080', color: '#FFFFFF' };
      default:
        return { ...styles.bookingStatus, backgroundColor: '#CCCCCC', color: '#000000' };
    }
  };

  const handleViewDetails = (bookingId: string) => {
    console.log("View details for booking:", bookingId);
  };

  const handleCancelBooking = (bookingId: string) => {
    console.log("Cancel booking:", bookingId);
  };

  const renderBooking = ({ item }: { item: Booking }) => (
    <View style={[styles.bookingCard, { borderLeftColor: getStatusStyle(item.status).backgroundColor }]}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingService}>{item.service.title}</Text>
        <Text style={getStatusStyle(item.status)}>
          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
        </Text>
      </View>
      <Text style={styles.bookingDate}>Date: {item.date} at {item.time}</Text>
      <Text style={styles.bookingProfessional}>Professional ID: {item.professionalId}</Text>
      <Text style={styles.bookingAddress}>Address: {item.address}</Text>
      <View style={styles.bookingActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleViewDetails(item.id)}
        >
          <Text style={styles.actionButtonText}>View</Text>
        </TouchableOpacity>
        {item.status === 'pending' && (
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: '#FF3B30' }]}
            onPress={() => handleCancelBooking(item.id)}
          >
            <Text style={styles.actionButtonText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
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
          <TouchableOpacity style={styles.retryButton} onPress={fetchBookings}>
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
          <Text style={styles.headerTitle}>My Bookings</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Upcoming Bookings</Text>
          {bookings.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>You don&apos;t have any bookings yet.</Text>
            </View>
          ) : (
            <FlatList
              data={bookings}
              renderItem={renderBooking}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}