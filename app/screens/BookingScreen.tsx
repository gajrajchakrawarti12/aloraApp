import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../src/hooks";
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
    content: {
      flex: 1,
      padding: moderateScale(20),
    },
    serviceCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      marginBottom: verticalScale(20),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    serviceHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: verticalScale(10),
    },
    serviceIcon: {
      width: moderateScale(50),
      height: moderateScale(50),
      borderRadius: moderateScale(25),
      backgroundColor: "#1E6FE0",
      justifyContent: "center",
      alignItems: "center",
      marginRight: moderateScale(15),
    },
    serviceIconText: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: moderateScale(20),
    },
    serviceName: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: "#000000",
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
    textArea: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
      height: verticalScale(100),
      textAlignVertical: "top",
    },
    datePicker: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
    },
    timePicker: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
    },
    bookButton: {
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
    bookButtonText: {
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

export default function BookingScreen() {
  const router = useRouter();
  const { serviceId } = useLocalSearchParams();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const { user } = useAuth();
  const [service, setService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    address: user?.address || "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [serviceLoading, setServiceLoading] = useState(true);

  const fetchService = useCallback(async () => {
    try {
      setServiceLoading(true);
      // For now, we'll create a mock service since we don't have the actual API endpoint
      // In a real implementation, you would fetch the service from the API
      const mockService: Service = {
        id: serviceId as string,
        title: "Plumbing Service",
        description: "Professional plumbing services",
        category: "Home Services"
      };
      setService(mockService);
    } catch (err) {
      console.error("Error fetching service:", err);
    } finally {
      setServiceLoading(false);
    }
  }, [serviceId]);

  useEffect(() => {
    if (serviceId) {
      fetchService();
    }
  }, [serviceId, fetchService]);

  const handleInputChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleBookService = async () => {
    // Basic validation
    if (!formData.date || !formData.time || !formData.address) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      // In a real implementation, you would call the API to create the booking
      console.log("Create booking with data:", { ...formData, serviceId });
      // const response = await ApiService.createBooking({
      //   serviceId,
      //   ...formData
      // });
      Alert.alert(
        "Success", 
        "Your booking has been created successfully!",
        [{ text: "OK", onPress: () => router.replace("/") }]
      );
    } catch (error) {
      console.error("Error creating booking:", error);
      Alert.alert("Error", "Failed to create booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (serviceLoading) {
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
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Book Service</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content}>
          {service && (
            <View style={styles.serviceCard}>
              <View style={styles.serviceHeader}>
                <View style={styles.serviceIcon}>
                  <Text style={styles.serviceIconText}>
                    {service.title.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.serviceName}>{service.title}</Text>
              </View>
            </View>
          )}

          <View style={styles.formGroup}>
            <Text style={styles.label}>Date *</Text>
            <TextInput
              style={styles.datePicker}
              value={formData.date}
              onChangeText={(value) => handleInputChange("date", value)}
              placeholder="Select date"
              onFocus={() => console.log("Open date picker")}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Time *</Text>
            <TextInput
              style={styles.timePicker}
              value={formData.time}
              onChangeText={(value) => handleInputChange("time", value)}
              placeholder="Select time"
              onFocus={() => console.log("Open time picker")}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Address *</Text>
            <TextInput
              style={styles.input}
              value={formData.address}
              onChangeText={(value) => handleInputChange("address", value)}
              placeholder="Enter your address"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Notes</Text>
            <TextInput
              style={styles.textArea}
              value={formData.notes}
              onChangeText={(value) => handleInputChange("notes", value)}
              placeholder="Any special instructions or notes"
              multiline
            />
          </View>

          <TouchableOpacity 
            style={styles.bookButton}
            onPress={handleBookService}
            disabled={loading}
          >
            <Text style={styles.bookButtonText}>
              {loading ? "Booking..." : "Book Service"}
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