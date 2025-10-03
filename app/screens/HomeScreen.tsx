import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../src/hooks";
import { ApiService } from "../../src/services/api";
import { Service } from "../../src/types";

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
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
    },
    profileButton: {
      width: moderateScale(40),
      height: moderateScale(40),
      borderRadius: moderateScale(20),
      backgroundColor: "#1E6FE0",
      justifyContent: "center",
      alignItems: "center",
    },
    profileButtonText: {
      color: "#FFFFFF",
      fontWeight: "600",
    },
    greeting: {
      padding: moderateScale(20),
      paddingBottom: verticalScale(10),
    },
    greetingText: {
      fontSize: moderateScale(24),
      fontWeight: "700",
      color: "#000000",
    },
    greetingSubtext: {
      fontSize: moderateScale(16),
      color: "#666666",
      marginTop: verticalScale(5),
    },
    searchContainer: {
      paddingHorizontal: moderateScale(20),
      paddingBottom: verticalScale(20),
    },
    searchInput: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
    },
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
      paddingHorizontal: moderateScale(20),
      paddingVertical: verticalScale(10),
    },
    serviceList: {
      paddingHorizontal: moderateScale(20),
    },
    serviceCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      marginRight: moderateScale(15),
      width: moderateScale(150),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    serviceIcon: {
      width: moderateScale(50),
      height: moderateScale(50),
      borderRadius: moderateScale(25),
      backgroundColor: "#1E6FE0",
      marginBottom: verticalScale(10),
      justifyContent: "center",
      alignItems: "center",
    },
    serviceIconText: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: moderateScale(20),
    },
    serviceName: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#000000",
      marginBottom: verticalScale(5),
    },
    serviceDescription: {
      fontSize: moderateScale(12),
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

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data fallback
  const getMockServices = (): Service[] => [
    {
      id: 'mock-1',
      title: 'Cleaning Service',
      description: 'Professional home cleaning services',
      category: 'Home',
    },
    {
      id: 'mock-2',
      title: 'Plumbing',
      description: 'Expert plumbing repairs and installation',
      category: 'Home',
    },
    {
      id: 'mock-3',
      title: 'Electrical Work',
      description: 'Safe and reliable electrical services',
      category: 'Home',
    },
    {
      id: 'mock-4',
      title: 'Gardening',
      description: 'Lawn care and garden maintenance',
      category: 'Outdoor',
    },
  ];

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getServices();
      
      // Ensure response is an array and has valid data
      if (Array.isArray(response)) {
        setServices(response);
      } else {
        // If API returns unexpected format, use mock data
        console.warn('API returned unexpected format, using mock data');
        setServices(getMockServices());
      }
    } catch (err) {
      console.error("Error fetching services:", err);
      // On error, show mock data instead of error state for better UX
      setServices(getMockServices());
      console.warn('Using mock data due to API error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const renderService = ({ item }: { item: Service }) => (
    <TouchableOpacity 
      style={styles.serviceCard}
      onPress={() => {
        if (item.id) {
          console.log('Navigate to service details', item.id);
          // TODO: Add navigation to service details screen
          // router.push(`/services/${item.id}`);
        } else {
          console.warn('Service missing ID:', item);
        }
      }}
    >
      <View style={styles.serviceIcon}>
        <Text style={styles.serviceIconText}>
          {item.title?.charAt(0) || 'S'}
        </Text>
      </View>
      <Text style={styles.serviceName} numberOfLines={1}>
        {item.title || 'Unknown Service'}
      </Text>
      <Text style={styles.serviceDescription} numberOfLines={2}>
        {item.description || 'No description available'}
      </Text>
    </TouchableOpacity>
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
          <TouchableOpacity style={styles.retryButton} onPress={fetchServices}>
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
          <Text style={styles.headerTitle}>Alora</Text>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => console.log("Navigate to profile")}
          >
            <Text style={styles.profileButtonText}>
              {user?.fullName?.charAt(0) || "U"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>
            Hello, {user?.fullName || "User"}!
          </Text>
          <Text style={styles.greetingSubtext}>
            What service are you looking for today?
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInput}>
            <Text>Search services...</Text>
          </View>
        </View>

        {/* Services Section */}
        <Text style={styles.sectionTitle}>Popular Services</Text>
        <FlatList
          data={services}
          renderItem={renderService}
          keyExtractor={(item, index) => item.id || `service-${index}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.serviceList}
        />
      </View>
    </SafeAreaView>
  );
}