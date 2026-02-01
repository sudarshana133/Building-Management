import {
  getMaintenanceDetail,
  getMaintenanceProgress,
} from "@/api/tenant/maintenance";
import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { dateFormatFromString } from "@/utils/date-format";
import { getStatusColor, getStatusIcon } from "@/utils/status";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  Avatar,
  Button,
  Card,
  Chip,
  List,
  Surface,
  Text,
} from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import MaintenanceImageCarousel from "../shared/MaintenanceImageCarousel";

export interface MaintenanceRequestData {
  id: string;
  title: string;
  category: string;
  status: STATUS;
  apartment: {
    name: string;
    address: string;
  };
  submittedDate: string;
  lastUpdate: string;
  description: string;
  landlord: {
    name: string;
    email: string;
    phoneNumber: string;
    avatar: string | null;
  };
  images: string[] | null;
}

interface MaintenanceRequestDetailProps {
  maintenanceId: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}

const MaintenanceRequestDetail = ({
  maintenanceId,
  refreshing = false,
  onRefresh,
}: MaintenanceRequestDetailProps) => {
  const [maintenanceData, setMaintenanceData] =
    useState<MaintenanceRequestData | null>(null);
  const [progressData, setProgressData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formatProgressData = (progressArray: any[]) => {
    return progressArray.map((item, index) => ({
      id: item.id,
      status: item.currentStatus,
      title: getProgressTitle(item.updateType, item.currentStatus),
      date: formatProgressDate(item.timestamp),
      time: formatProgressTime(item.timestamp),
      description: item.notes || item.message || "No additional details",
      updatedBy: item.updatedByName,
      role: item.updatedByRole,
      isLast: index === progressArray.length - 1,
    }));
  };

  const getProgressTitle = (updateType: string, status: string) => {
    switch (updateType.toLowerCase()) {
      case "status_change":
        return getStatusDisplayName(status);
      default:
        return updateType.replace("_", " ");
    }
  };

  const getStatusDisplayName = (status: string) => {
    switch (status) {
      case "SUBMITTED":
        return "Maintenance Request Submit";
      case "IN_PROGRESS":
        return "Visit Schedule";
      case "RESOLVED":
        return "Issue Resolved";
      case "CANCELLED":
        return "Request Cancelled";
      case "OPEN":
        return "Request Opened";
      default:
        return status.replace("_", " ");
    }
  };

  const formatProgressDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatProgressTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const renderTimelineItem = (item: any, index: number) => (
    <View key={item.id} style={styles.timelineItemContainer}>
      {/* Timeline Icon and Line */}
      <View style={styles.timelineIconContainer}>
        <View
          style={[
            styles.timelineIcon,
            { backgroundColor: getStatusColor(item.status) },
          ]}
        >
          <Ionicons name={getStatusIcon(item.status)} size={16} color="white" />
        </View>
        {!item.isLast && <View style={styles.timelineLine} />}
      </View>

      {/* Timeline Content */}
      <View style={styles.timelineContent}>
        <Text variant="titleMedium" style={styles.timelineTitle}>
          {item.title}
        </Text>
        <Text variant="bodySmall" style={styles.timelineDateTime}>
          {item.date} • {item.time}
        </Text>
        <Text variant="bodyMedium" style={styles.timelineDescription}>
          {item.description}
        </Text>
        {item.updatedBy && (
          <Text variant="bodySmall" style={styles.timelineUpdatedBy}>
            Updated by {item.updatedBy} ({item.role.replace("_", " ")})
          </Text>
        )}
      </View>
    </View>
  );

  const fetchData = async () => {
    try {
      setError(null);
      setLoading(true);

      const [detailRes, progressRes] = await Promise.all([
        getMaintenanceDetail(maintenanceId),
        getMaintenanceProgress(maintenanceId),
      ]);

      // Set maintenance data
      const data = detailRes.data;
      setMaintenanceData({
        id: data.id,
        title: data.apartmentUnitNumber,
        category: data.serviceCategoryName,
        apartment: {
          name: data.apartmentUnitNumber,
          address: data.propertyAddress,
        },
        submittedDate: data.createdAt,
        lastUpdate: data.updatedAt,
        description: data.description,
        status: data.status,
        landlord: {
          name: data.landlordName,
          email: data.landlordEmail,
          phoneNumber: data.landlordPhone,
          avatar: data.landlordProfileImageUrl || null,
        },
        images:
          data.photos?.map((photo: { photoData: string }) => photo.photoData) ??
          null,
      });

      // Set progress data - sort by timestamp descending (newest first)
      const sortedProgress = progressRes.data.sort(
        (a: any, b: any) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      );
      const formattedProgress = formatProgressData(sortedProgress);
      setProgressData(formattedProgress);
    } catch {
      setError("Failed to load maintenance details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (maintenanceId) {
      fetchData();
    }
  }, [maintenanceId]);

  const handleRefresh = () => {
    fetchData();
  };

  useEffect(() => {
    if (refreshing) {
      fetchData();
    }
  }, [refreshing]);

  if (loading) {
    return <MaintenanceDetailSkeleton />;
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <List.Icon icon="alert-circle" color="#F44336" />
        <Text variant="headlineSmall" style={styles.errorTitle}>
          Something went wrong
        </Text>
        <Text variant="bodyMedium" style={styles.errorMessage}>
          {error}
        </Text>
        <Button
          buttonColor={theme.colors.primary}
          textColor="#fff"
          mode="outlined"
          onPress={handleRefresh}
          style={styles.retryButtonStyle}
          icon="refresh"
        >
          Try again
        </Button>
      </View>
    );
  }

  if (!maintenanceData) {
    return null;
  }

  return (
    <View style={styles.container}>
      {maintenanceData.images && (
        <MaintenanceImageCarousel
          images={maintenanceData.images.map((url) => ({ uri: url }))}
          height={verticalScale(250)}
        />
      )}
      {/* Unit Details - No Card Wrapper */}
      <View style={styles.unitDetailsContainer}>
        {/* Header with Title and Status */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <List.Icon
              icon="tools"
              color={theme.colors.primary}
              style={{ marginTop: scale(5) }}
            />
            <View style={styles.headerInfo}>
              <Text variant="headlineSmall" style={styles.mainTitle}>
                {maintenanceData.title}
              </Text>
              <Text variant="bodyMedium" style={styles.category}>
                {maintenanceData.category}
              </Text>
            </View>
          </View>
          <Chip
            mode="flat"
            textStyle={[
              styles.statusText,
              { color: getStatusColor(maintenanceData.status) },
            ]}
            style={[
              styles.statusChip,
              {
                backgroundColor: `${getStatusColor(maintenanceData.status)}20`,
              },
            ]}
          >
            {maintenanceData.status.replace("_", " ")}
          </Chip>
        </View>

        {/* Apartment Info */}
        <View style={styles.apartmentSection}>
          <View style={styles.apartmentRow}>
            <List.Icon icon="office-building" color="#666" />
            <View style={styles.apartmentContent}>
              <Text style={styles.apartmentAddress}>
                {maintenanceData.apartment.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Dates */}
        <View style={styles.dateRow}>
          <View style={styles.dateItem}>
            <Text variant="bodySmall" style={styles.dateLabel}>
              Submitted:
            </Text>
            <Text variant="bodyLarge" style={styles.dateValue}>
              {dateFormatFromString(maintenanceData.submittedDate)}
            </Text>
          </View>
          <View style={styles.dateItem}>
            <Text variant="bodySmall" style={styles.dateLabel}>
              Last Update:
            </Text>
            <Text variant="bodyLarge" style={styles.dateValue}>
              {dateFormatFromString(maintenanceData.lastUpdate)}
            </Text>
          </View>
        </View>
      </View>

      {/* Landlord Details Card */}
      <Card.Title title="Landlord Details" titleStyle={styles.cardTitle} />
      <Surface style={styles.featuresContainer}>
        {maintenanceData.landlord.avatar && (
          <Avatar.Image
            size={moderateScale(40)}
            source={{ uri: maintenanceData.landlord.avatar }}
          />
        )}
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>
            {maintenanceData.landlord.name}
          </Text>
          <Text style={styles.contactEmail}>
            {maintenanceData.landlord.email}
          </Text>
          <Text style={styles.contactPhone}>
            {maintenanceData.landlord.phoneNumber}
          </Text>
        </View>
      </Surface>

      {/* Description Card */}
      <Card.Title title="Description" titleStyle={styles.cardTitle} />
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="bodyMedium" style={styles.description}>
            {maintenanceData.description}
          </Text>
        </Card.Content>
      </Card>

      {/* Maintenance Progress Card */}
      {progressData.length > 0 && (
        <Card style={styles.card} mode="elevated">
          <Card.Title
            title="Maintenance Progress"
            titleStyle={styles.progressCardTitle}
          />
          <Card.Content style={styles.timelineContainer}>
            {progressData.map(renderTimelineItem)}
          </Card.Content>
        </Card>
      )}
    </View>
  );
};

// Skeleton Loader Component
const MaintenanceDetailSkeleton = () => (
  <View style={styles.container}>
    {/* Unit Details Skeleton */}
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        {/* Header Skeleton */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Skeleton width={24} height={24} borderRadius={12} animated />
            <View style={styles.headerInfo}>
              <Skeleton
                width="60%"
                height={24}
                animated
                style={{ marginBottom: 8 }}
              />
              <Skeleton width="40%" height={16} animated />
            </View>
          </View>
          <Skeleton width={80} height={28} borderRadius={14} animated />
        </View>

        {/* Apartment Info Skeleton */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: scale(12),
          }}
        >
          <Skeleton width={24} height={24} borderRadius={12} animated />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Skeleton
              width="50%"
              height={18}
              animated
              style={{ marginBottom: 4 }}
            />
            <Skeleton width="80%" height={14} animated />
          </View>
        </View>

        {/* Dates Skeleton */}
        <View style={styles.dateRow}>
          <View style={styles.dateItem}>
            <Skeleton
              width="60%"
              height={14}
              animated
              style={{ marginBottom: 4 }}
            />
            <Skeleton width="80%" height={18} animated />
          </View>
          <View style={styles.dateItem}>
            <Skeleton
              width="60%"
              height={14}
              animated
              style={{ marginBottom: 4 }}
            />
            <Skeleton width="80%" height={18} animated />
          </View>
        </View>
      </Card.Content>
    </Card>

    {/* Description Skeleton */}
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <Skeleton
          width="40%"
          height={20}
          animated
          style={{ marginBottom: 16 }}
        />
        <Skeleton
          width="100%"
          height={16}
          animated
          style={{ marginBottom: 8 }}
        />
        <Skeleton
          width="100%"
          height={16}
          animated
          style={{ marginBottom: 8 }}
        />
        <Skeleton width="60%" height={16} animated />
      </Card.Content>
    </Card>

    {/* Progress Skeleton */}
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <Skeleton
          width="50%"
          height={20}
          animated
          style={{ marginBottom: 16 }}
        />
        {[1, 2, 3].map((item) => (
          <View
            key={item}
            style={[
              styles.timelineItem,
              { flexDirection: "row", marginBottom: 16 },
            ]}
          >
            <Skeleton width={32} height={32} borderRadius={16} animated />
            <View style={{ marginLeft: 16, flex: 1 }}>
              <Skeleton
                width="70%"
                height={18}
                animated
                style={{ marginBottom: 4 }}
              />
              <Skeleton
                width="90%"
                height={14}
                animated
                style={{ marginBottom: 2 }}
              />
              <Skeleton width="50%" height={14} animated />
            </View>
          </View>
        ))}
      </Card.Content>
    </Card>
  </View>
);

export default MaintenanceRequestDetail;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  unitDetailsContainer: {
    backgroundColor: "#fff",
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    borderRadius: scale(12),
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  headerInfo: {
    marginLeft: scale(12),
    flex: 1,
  },
  mainTitle: {
    color: "#2c3e50",
    fontWeight: "bold",
    fontSize: moderateScale(20),
  },
  category: {
    color: "#666",
    marginTop: verticalScale(4),
    fontSize: moderateScale(14),
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },

  // Fixed Apartment Section Styles (removed apartmentItem)
  apartmentSection: {
    marginBottom: verticalScale(16),
  },
  apartmentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  apartmentContent: {
    marginLeft: scale(12),
    flex: 1,
  },
  apartmentTitle: {
    fontSize: moderateScale(16),
    color: "#2c3e50",
    fontWeight: "600",
    marginBottom: verticalScale(2),
  },
  apartmentAddress: {
    fontSize: moderateScale(14),
    color: "#666",
    lineHeight: moderateScale(20),
    marginTop: verticalScale(2),
  },

  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    color: "#666",
    fontSize: moderateScale(12),
  },
  dateValue: {
    color: "#2c3e50",
    fontWeight: "600",
    marginTop: verticalScale(4),
    fontSize: moderateScale(16),
  },
  cardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: theme.colors.primary,
    marginTop: verticalScale(8),
  },
  progressCardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2c3e50",
    marginTop: verticalScale(8),
  },
  description: {
    color: "#2c3e50",
    lineHeight: moderateScale(22),
    fontSize: moderateScale(14),
  },

  // Landlord Styles
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(16),
    backgroundColor: "#f8f9fa",
    marginHorizontal: scale(16),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(16),
  },
  contactInfo: {
    flex: 1,
    marginLeft: scale(12),
  },
  contactName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#2c3e50",
  },
  contactEmail: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: verticalScale(2),
  },
  contactPhone: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: verticalScale(2),
  },

  // Timeline Styles
  timelineContainer: {
    paddingVertical: verticalScale(8),
  },
  timelineItemContainer: {
    flexDirection: "row",
    marginBottom: verticalScale(16),
  },
  timelineIconContainer: {
    alignItems: "center",
    marginRight: scale(16),
    width: scale(32),
  },
  timelineIcon: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#E0E0E0",
    marginTop: verticalScale(8),
  },
  timelineContent: {
    flex: 1,
    paddingBottom: verticalScale(4),
  },
  timelineTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: verticalScale(4),
  },
  timelineDateTime: {
    fontSize: moderateScale(12),
    color: "#666",
    marginBottom: verticalScale(6),
  },
  timelineDescription: {
    fontSize: moderateScale(14),
    color: "#2c3e50",
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(4),
  },
  timelineUpdatedBy: {
    fontSize: moderateScale(12),
    color: "#666",
    fontStyle: "italic",
    marginTop: verticalScale(2),
  },
  timelineItem: {
    paddingLeft: 0,
    marginBottom: verticalScale(12),
  },

  // Error Styles
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(32),
  },
  errorTitle: {
    color: "#2c3e50",
    fontWeight: "bold",
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
    textAlign: "center",
    fontSize: moderateScale(18),
  },
  errorMessage: {
    color: "#666",
    textAlign: "center",
    marginBottom: verticalScale(24),
    lineHeight: moderateScale(20),
    fontSize: moderateScale(14),
  },
  retryButton: {
    width: "100%",
    maxWidth: 200,
  },
  retryButtonStyle: {
    marginTop: verticalScale(16),
  },
  retryText: {
    color: theme.colors.primary,
    fontWeight: "600",
    fontSize: moderateScale(16),
  },
});
