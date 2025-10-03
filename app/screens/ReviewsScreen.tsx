import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Review } from "../../src/types";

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
      marginBottom: verticalScale(10),
    },
    reviewDate: {
      fontSize: moderateScale(12),
      color: "#666666",
      textAlign: 'right',
    },
    ratingContainer: {
      flexDirection: 'row',
      marginBottom: verticalScale(5),
    },
    star: {
      fontSize: moderateScale(16),
      color: "#FFD700",
      marginRight: moderateScale(2),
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

export default function ReviewsScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, we'll create mock reviews since we don't have the actual API endpoint
      // In a real implementation, you would fetch the reviews from the API
      const mockReviews: Review[] = [
        {
          id: "1",
          reviewer: "John Smith",
          reviewee: "user1",
          rating: 5,
          comment: "Excellent service! The plumber was very professional and fixed the issue quickly.",
          createdAt: "2023-06-01T10:00:00Z"
        },
        {
          id: "2",
          reviewer: "Jane Doe",
          reviewee: "user1",
          rating: 4,
          comment: "Good service overall. The electrician was knowledgeable and completed the job on time.",
          createdAt: "2023-06-02T14:30:00Z"
        },
        {
          id: "3",
          reviewer: "Bob Johnson",
          reviewee: "user1",
          rating: 5,
          comment: "Outstanding work! The cleaning service exceeded my expectations.",
          createdAt: "2023-06-03T09:15:00Z"
        }
      ];
      setReviews(mockReviews);
    } catch (err) {
      setError("Failed to load reviews. Please try again.");
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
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
    return <View style={styles.ratingContainer}>{stars}</View>;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const renderReview = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Text style={styles.reviewerName}>{item.reviewer}</Text>
        <Text style={styles.reviewRating}>{item.rating}/5</Text>
      </View>
      {renderStars(item.rating)}
      <Text style={styles.reviewComment}>{item.comment}</Text>
      <Text style={styles.reviewDate}>{formatDate(item.createdAt)}</Text>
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
          <TouchableOpacity style={styles.retryButton} onPress={fetchReviews}>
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
          <Text style={styles.headerTitle}>My Reviews</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Reviews Received</Text>
          {reviews.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>You don&apos;t have any reviews yet.</Text>
            </View>
          ) : (
            <FlatList
              data={reviews}
              renderItem={renderReview}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}