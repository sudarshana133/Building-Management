import { getRecentMaintenceOfProperty } from "@/api/manager/property";
import RecentMaintenanceSkeleton from "@/components/authenticated/manager/skeletons/PropertyDetailSkeletons/RecentMaintenanceSkeleton";
import { STATUS } from "@/types/shared/maintenance";
import { dateFormatFromString } from "@/utils/date-format";
import { getStatusColor, getStatusIcon } from "@/utils/status";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Card, Chip } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceRequest {
  id: string;
  title: string;
  apartmentUnitNumber: string;
  createdAt: string;
  status: STATUS;
}

interface RecentMaintenanceProps {
  propertyId: string;
}

const RecentMaintenance = ({ propertyId }: RecentMaintenanceProps) => {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const loadMaintenance = async () => {
        if (!propertyId) return;
        setIsLoading(true);
        try {
          const res = await getRecentMaintenceOfProperty(propertyId);
          if (!isCancelled) {
            const maintenanceData = (res.data || []).map((req) => ({
              id: req.id,
              title: req.title,
              apartmentUnitNumber: req.apartmentUnitNumber,
              createdAt: req.createdAt,
              status: req.status,
            }));
            setRequests(maintenanceData);
          }
        } catch (error) {
          console.error("Failed to load maintenance requests:", error);
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };
      loadMaintenance();
      return () => {
        isCancelled = true;
      };
    }, [propertyId])
  );

  if (isLoading) {
    return <RecentMaintenanceSkeleton />;
  }

  return (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <Text style={styles.sectionTitle}>Recent Maintenance</Text>
        {requests.length > 0 ? (
          <View style={styles.maintenanceContainer}>
            {requests.map((request, index) => (
              <View key={index} style={styles.maintenanceRow}>
                <View style={styles.maintenanceIconContainer}>
                  <View
                    style={[
                      styles.maintenanceIcon,
                      { backgroundColor: getStatusColor(request.status) },
                    ]}
                  >
                    <Ionicons
                      name={getStatusIcon(request.status)}
                      size={scale(16)}
                      color="white"
                    />
                  </View>
                </View>
                <View style={styles.maintenanceDetails}>
                  <Text style={styles.maintenanceTitle} numberOfLines={1}>
                    {request.title}
                  </Text>
                  <Text style={styles.maintenanceUnit}>
                    Unit {request.apartmentUnitNumber} •{" "}
                    {dateFormatFromString(request.createdAt)}
                  </Text>
                  <Chip
                    mode="flat"
                    textStyle={[
                      styles.statusText,
                      { color: getStatusColor(request.status) },
                    ]}
                    style={[
                      styles.statusChip,
                      {
                        backgroundColor: `${getStatusColor(request.status)}20`,
                      },
                    ]}
                  >
                    {request.status.replace("_", " ")}
                  </Chip>
                </View>
                <View style={styles.maintenanceRight}>
                  <Button
                    icon="chevron-right"
                    contentStyle={{ flexDirection: "row-reverse" }}
                    onPress={() =>
                      router.push(
                        `/(authenticated)/manager/maintenance/${request.id}`
                      )
                    }
                  >
                    View
                  </Button>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.noItemsText}>
            No recent maintenance requests.
          </Text>
        )}
      </Card.Content>
    </Card>
  );
};
export default RecentMaintenance;
const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  cardContent: {
    padding: scale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(16),
  },
  maintenanceContainer: {
    gap: verticalScale(12),
  },
  maintenanceRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  maintenanceIconContainer: {
    marginRight: scale(12),
  },
  maintenanceIcon: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    justifyContent: "center",
    alignItems: "center",
  },
  maintenanceDetails: {
    flex: 1,
  },
  maintenanceTitle: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(2),
  },
  maintenanceUnit: {
    fontSize: moderateScale(12),
    color: "#666666",
  },
  statusChip: {
    alignSelf: "flex-start",
    marginTop: verticalScale(4),
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  maintenanceRight: {
    alignItems: "flex-end",
  },
  noItemsText: {
    fontSize: moderateScale(14),
    color: "#666666",
    textAlign: "center",
    marginTop: verticalScale(20),
    fontStyle: "italic",
  },
});
