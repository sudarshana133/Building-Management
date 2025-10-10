import { getPropertyDetail } from "@/api/manager/property";
import PropertyOverviewSkeleton from "@/components/authenticated/manager/skeletons/PropertyDetailSkeletons/PropertyOverviewSkeleton";
import ImageCarousel from "@/components/authenticated/shared/ImageCarousel";
import { theme } from "@/styles/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface PropertyOverviewData {
  propertyName: string;
  propertyAddress: string;
  totalUnit: number;
  occupied: number;
  vacant: number;
  propertyImages: string[] | null;
}

interface PropertyOverviewProps {
  propertyId: string;
}

const PropertyOverview = ({ propertyId }: PropertyOverviewProps) => {
  const [overview, setOverview] = useState<PropertyOverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const loadPropertyOverview = async () => {
        if (!propertyId) return;
        setIsLoading(true);
        try {
          const res = await getPropertyDetail(propertyId);
          if (!isCancelled) {
            const data = res.data;
            setOverview({
              propertyName: data.name,
              propertyAddress: data.address,
              totalUnit: data.totalUnits,
              occupied: data.occupiedUnits,
              vacant: data.vacantUnits,
              propertyImages: data.imageUrls,
            });
          }
        } catch (error) {
          console.error("Failed to load property overview:", error);
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };
      loadPropertyOverview();
      return () => {
        isCancelled = true;
      };
    }, [propertyId])
  );

  if (isLoading) {
    return <PropertyOverviewSkeleton />;
  }

  if (!overview) {
    return null; // Or some error/empty state
  }

  return (
    <>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          {overview.propertyImages && overview.propertyImages.length > 0 && (
            <View style={styles.imageSection}>
              <ImageCarousel images={overview.propertyImages} />
            </View>
          )}

          <Text style={styles.propertyName}>{overview.propertyName}</Text>
          <View style={styles.propertyAddress}>
            <MaterialIcons
              name={"location-on"}
              size={scale(16)}
              color={theme.colors.secondaryTextColor}
            />
            <Text>{overview.propertyAddress}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Units</Text>
              <Text style={styles.statNumber}>{overview.totalUnit}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Occupied</Text>
              <Text style={[styles.statNumber, styles.occupiedNumber]}>
                {overview.occupied}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Vacant</Text>
              <Text style={[styles.statNumber, styles.vacantNumber]}>
                {overview.vacant}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </>
  );
};
export default PropertyOverview;
const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  cardContent: {
    padding: scale(16),
  },
  imageSection: {
    marginBottom: verticalScale(12),
    borderRadius: moderateScale(8),
    overflow: "hidden",
  },
  propertyName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: verticalScale(4),
  },
  propertyAddress: {
    fontSize: moderateScale(14),
    color: "#666666",
    marginBottom: verticalScale(16),
    lineHeight: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginTop: verticalScale(8),
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  statLabel: {
    fontSize: moderateScale(12),
    color: "#666666",
    marginBottom: verticalScale(4),
  },
  occupiedNumber: {
    color: "#28a745",
  },
  vacantNumber: {
    color: "#dc3545",
  },
});
