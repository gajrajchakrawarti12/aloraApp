import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from "react-native";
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
    sendButton: {
      padding: moderateScale(10),
    },
    sendButtonText: {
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
    textArea: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      fontSize: moderateScale(16),
      backgroundColor: "#FAFAFA",
      height: verticalScale(120),
      textAlignVertical: "top",
    },
    ratingContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginVertical: verticalScale(10),
    },
    star: {
      fontSize: moderateScale(32),
      color: "#CCCCCC",
      marginHorizontal: moderateScale(5),
    },
    starSelected: {
      color: "#FFD700",
    },
    sendFeedbackButton: {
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
    sendFeedbackButtonText: {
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

export default function FeedbackScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  // const { user } = useAuth(); // Uncomment when needed
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleStarPress = (starIndex: number) => {
    setRating(starIndex);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity key={i} onPress={() => handleStarPress(i)}>
          <Text style={[styles.star, i <= rating && styles.starSelected]}>
            ★
          </Text>
        </TouchableOpacity>
      );
    }
    return <View style={styles.ratingContainer}>{stars}</View>;
  };

  const handleSendFeedback = async () => {
    // Basic validation
    if (!subject || !message) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      // In a real implementation, you would call the API to submit feedback
      console.log("Submit feedback with data:", { subject, message, rating });
      // const response = await ApiService.submitFeedback({
      //   subject,
      //   message,
      //   rating,
      //   name: user?.fullName,
      //   email: user?.email
      // });
      Alert.alert("Success", "Thank you for your feedback!");
      
      // Clear form fields
      setSubject("");
      setMessage("");
      setRating(0);
      
      // Navigate back
      router.back();
    } catch (error) {
      console.error("Error submitting feedback:", error);
      Alert.alert("Error", "Failed to submit feedback. Please try again.");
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
          <Text style={styles.headerTitle}>Send Feedback</Text>
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={handleSendFeedback}
            disabled={loading}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>We Value Your Opinion</Text>
            <Text style={styles.label}>How would you rate your experience?</Text>
            {renderStars()}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Subject</Text>
            <TextInput
              style={styles.input}
              value={subject}
              onChangeText={setSubject}
              placeholder="Enter subject"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              style={styles.textArea}
              value={message}
              onChangeText={setMessage}
              placeholder="Enter your feedback message"
              multiline
            />
          </View>

          <TouchableOpacity 
            style={styles.sendFeedbackButton}
            onPress={handleSendFeedback}
            disabled={loading}
          >
            <Text style={styles.sendFeedbackButtonText}>
              {loading ? "Sending..." : "Send Feedback"}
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