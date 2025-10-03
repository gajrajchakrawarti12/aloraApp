import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Favorite, Professional } from "../../src/types";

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
    professionalCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(15),
      marginBottom: verticalScale(15),
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    professionalIcon: {
      width: moderateScale(50),
      height: moderateScale(50),
      borderRadius: moderateScale(25),
      backgroundColor: "#1E6FE0",
      justifyContent: "center",
      alignItems: "center",
      marginRight: moderateScale(15),
    },
    professionalIconText: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: moderateScale(20),
    },
    professionalInfo: {
      flex: 1,
    },
    professionalName: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#000000",
      marginBottom: verticalScale(3),
    },
    professionalServices: {
      fontSize: moderateScale(14),
      color: "#666666",
    },
    removeButton: {
      backgroundColor: '#FF3B30',
      paddingHorizontal: moderateScale(15),
      paddingVertical: verticalScale(8),
      borderRadius: moderateScale(8),
    },
    removeButtonText: {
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

export default function FavoritesScreen() {
  const { width, height } = useWindowDimensions();
  const styles = createResponsiveStyles(width, height);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, we'll create mock favorites since we don't have the actual API endpoint
      // In a real implementation, you would fetch the favorites from the API
      const mockFavorites: Favorite[] = [
        {
          id: "1",
          userId: "user1",
          professionalId: "prof1",
          createdAt: "2023-06-01"
        },
        {
          id: "2",
          userId: "user1",
          professionalId: "prof2",
          createdAt: "2023-06-02"
        }
      ];
      
      const mockProfessionals: Professional[] = [
        {
          id: "prof1",
          fullName: "John Smith",
          username: "johnsmith",
          email: "john@example.com",
          phone: "123-456-7890",
          role: "professional",
          servicesOffered: ["Plumbing", "Electrical"],
          rating: 4.5
        },
        {
          id: "prof2",
          fullName: "Jane Doe",
          username: "janedoe",
          email: "jane@example.com",
          phone: "098-765-4321",
          role: "professional",
          servicesOffered: ["Cleaning", "Gardening"],
          rating: 4.8
        }
      ];
      
      setFavorites(mockFavorites);
      setProfessionals(mockProfessionals);
    } catch (err) {
      setError("Failed to load favorites. Please try again.");
      console.error("Error fetching favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (professionalId: string) => {
    try {
      // In a real implementation, you would call the API to remove the favorite
      console.log("Remove favorite:", professionalId);
      // Update the local state
      setFavorites(favorites.filter(fav => fav.professionalId !== professionalId));
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  };

  const renderProfessional = ({ item }: { item: Professional }) => {
    const favorite = favorites.find(fav => fav.professionalId === item.id);
    
    if (!favorite) return null;
    
    return (
      <View style={styles.professionalCard}>
        <View style={styles.professionalIcon}>
          <Text style={styles.professionalIconText}>
            {item.fullName.charAt(0)}
          </Text>
        </View>
        <View style={styles.professionalInfo}>
          <Text style={styles.professionalName}>{item.fullName}</Text>
          <Text style={styles.professionalServices}>
            {item.servicesOffered?.join(', ') || 'No services listed'}
          </Text>
        </View>
        <TouchableOpacity 
          style={styles.removeButton}
          onPress={() => handleRemoveFavorite(item.id)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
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
          <TouchableOpacity style={styles.retryButton} onPress={fetchFavorites}>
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
          <Text style={styles.headerTitle}>Favorites</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Favorite Professionals</Text>
          {professionals.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>You don&apos;t have any favorites yet.</Text>
            </View>
          ) : (
            <FlatList
              data={professionals}
              renderItem={renderProfessional}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}