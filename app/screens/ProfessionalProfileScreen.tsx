import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Professional, Review } from "../../src/types";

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
    favoriteButton: {
      padding: moderateScale(10),
    },
    favoriteButtonText: {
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
    professionalName: {
      fontSize: moderateScale(24),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(5),
    },
    professionalRating: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: verticalScale(10),
    },
    ratingText: {
      fontSize: moderateScale(16),
      color: "#000000",
      marginLeft: moderateScale(5),
    },
    star: {
      fontSize: moderateScale(16),
      color: "#FFD700",
    },
    professionalServices: {
      fontSize: moderateScale(14),
      color: "#666666",
      textAlign: "center",
      marginBottom: verticalScale(15),
    },
    professionalBio: {
      fontSize: moderateScale(14),
      color: "#666666",
      textAlign: "center",
      lineHeight: moderateScale(20),
      marginBottom: verticalScale(20),
    },
    bookButton: {
      backgroundColor: "#1E6FE0",
      paddingHorizontal: moderateScale(30),
      paddingVertical: verticalScale(15),
      borderRadius: moderateScale(12),
      alignItems: "center",
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      marginBottom: verticalScale(30),
    },
    bookButtonText: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "600",
    },
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "700",
      color: "#000000",
      marginBottom: verticalScale(15),
    },
    reviewCard: {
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
    reviewHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: verticalScale(10),
    },
    reviewerName: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#000000",
    },
    reviewRating: {
      fontSize: moderateScale(14),
      fontWeight: "600",
    },
    reviewComment: {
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
  });
};

export default function ProfessionalProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  // const { user } = useAuth(); // Not used in this component
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfessional = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, we'll create a mock professional since we don't have the actual API endpoint
      // In a real implementation, you would fetch the professional from the API
      const mockProfessional: Professional = {
        id: id as string,
        fullName: "John Smith",
        username: "johnsmith",
        email: "john@example.com",
        phone: "123-456-7890",
        role: "professional",
        servicesOffered: ["Plumbing", "Electrical", "HVAC"],
        rating: 4.5,
        bio: "Experienced professional with over 10 years in home services. Licensed and insured. Specializing in plumbing, electrical work, and HVAC systems."
      };
      setProfessional(mockProfessional);
    } catch (err) {
      setError("Failed to load professional profile. Please try again.");
      console.error("Error fetching professional:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchReviews = useCallback(async () => {
    try {
      // For now, we'll create mock reviews since we don't have the actual API endpoint
      // In a real implementation, you would fetch the reviews from the API
      const mockReviews: Review[] = [
        {
          id: "1",
          reviewer: "Alice Johnson",
          reviewee: id as string,
          rating: 5,
          comment: "Excellent service! John was very professional and fixed the issue quickly.",
          createdAt: "2023-06-01T10:00:00Z"
        },
        {
          id: "2",
          reviewer: "Bob Smith",
          reviewee: id as string,
          rating: 4,
          comment: "Good service overall. The work was completed on time and within budget.",
          createdAt: "2023-06-02T14:30:00Z"
        }
      ];
      setReviews(mockReviews);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchProfessional();
      fetchReviews();
    }
  }, [id, fetchProfessional, fetchReviews]);

  const handleToggleFavorite = () => {
    // In a real implementation, you would call the API to add/remove from favorites
    setIsFavorite(!isFavorite);
    console.log("Toggle favorite for professional:", id);
  };

  const handleBookService = () => {
    // Navigate to booking screen
    console.log("Book service with professional:", id);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '★' : '☆'}
        </Text>
      );
    }
    return stars;
  };

  const renderReview = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Text style={styles.reviewerName}>{item.reviewer}</Text>
        <Text style={styles.reviewRating}>{item.rating}/5</Text>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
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
          <TouchableOpacity style={styles.retryButton} onPress={fetchProfessional}>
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
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={handleToggleFavorite}
          >
            <Text style={styles.favoriteButtonText}>
              {isFavorite ? "★" : "☆"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {professional && (
            <>
              {/* Profile Header */}
              <View style={styles.profileHeader}>
                <View style={styles.profilePicture}>
                  <Text style={styles.profilePictureText}>
                    {professional.fullName.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.professionalName}>{professional.fullName}</Text>
                <View style={styles.professionalRating}>
                  {renderStars(professional.rating || 0)}
                  <Text style={styles.ratingText}>{professional.rating || 0}/5</Text>
                </View>
                <Text style={styles.professionalServices}>
                  {professional.servicesOffered?.join(', ') || 'No services listed'}
                </Text>
                <Text style={styles.professionalBio}>
                  {professional.bio || 'No bio available'}
                </Text>
                
                <TouchableOpacity 
                  style={styles.bookButton}
                  onPress={handleBookService}
                >
                  <Text style={styles.bookButtonText}>Book Service</Text>
                </TouchableOpacity>
              </View>

              {/* Reviews Section */}
              <Text style={styles.sectionTitle}>Reviews</Text>
              {reviews.length === 0 ? (
                <Text>No reviews yet.</Text>
              ) : (
                <FlatList
                  data={reviews}
                  renderItem={renderReview}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                />
              )}
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}