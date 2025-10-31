import { MaintenancePhoto } from "@/api/types";
import { STATUS } from "@/types/shared/maintenance";
import { dateFormatFromString } from "@/utils/date-format";
import { getStatusColor } from "@/utils/status";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Card, Chip, Icon, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import ImageCarousel from "../shared/ImageCarousel";

interface MaintenanceCardProps {
  id: string;
  title: string;
  status: STATUS;
  category: string;
  description: string;
  images: MaintenancePhoto[] | null;
  submittedDate: string;
  managerUpdate: string | null;
  onPress: (id: string) => void;
}

const MaintenanceCard: React.FC<MaintenanceCardProps> = ({
  id,
  title,
  status,
  category,
  description,
  images,
  submittedDate,
  managerUpdate,
  onPress,
}) => {
  const STATUS_LABELS: Record<string, string> = {
    ALL: "All",
    OPEN: "Open",
    IN_PROGRESS: "In Progress",
    SUBMITTED: "Submitted",
    RESOLVED: "Resolved",
    CANCELLED: "Cancelled",
  };
  return (
    <Pressable onPress={() => onPress(id)}>
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Icon source="wrench" size={24} color="#666" />
            </View>
            <View style={styles.headerContent}>
              <Text variant="titleMedium" style={styles.title}>
                {title}
              </Text>
              <Text variant="bodyMedium" style={styles.category}>
                {category}
              </Text>
            </View>
            <Chip
              mode="flat"
              textStyle={[styles.statusText, { color: getStatusColor(status) }]}
              style={[
                styles.statusChip,
                {
                  backgroundColor: `${getStatusColor(status)}20`,
                },
              ]}
            >
              {STATUS_LABELS[status] || status}
            </Chip>
          </View>

          {/* Description */}
          <Text variant="bodyMedium" style={styles.description}>
            {description}
          </Text>

          {/* Images Section */}
          {images && images.length > 0 && (
            <View style={{ marginBottom: verticalScale(16) }}>
              <ImageCarousel
                images={images.map((img) =>
                  typeof img === "number" ? img : img.photoData
                )}
                height={100}
              />
            </View>
          )}

          {/* Submitted Date */}
          <Text variant="bodySmall" style={styles.submittedDate}>
            Submitted: {dateFormatFromString(submittedDate)}
          </Text>

          {/* Manager Update */}
          {managerUpdate && (
            <View style={styles.managerUpdateContainer}>
              <View style={styles.managerUpdateBar} />
              <View style={styles.managerUpdateContent}>
                <Text variant="bodySmall" style={styles.managerUpdateTitle}>
                  Manager Update:
                </Text>
                <Text variant="bodyMedium" style={styles.managerUpdateText}>
                  {managerUpdate}
                </Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: scale(16),
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(12),
  },
  iconContainer: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: scale(12),
  },
  headerContent: {
    flex: 1,
    marginRight: scale(12),
  },
  title: {
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: verticalScale(4),
    fontSize: moderateScale(16),
  },
  category: {
    color: "#666",
    fontSize: moderateScale(14),
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  statusText: {
    fontWeight: "500",
    fontSize: moderateScale(12),
  },
  description: {
    color: "#333",
    lineHeight: verticalScale(20),
    fontSize: moderateScale(14),
  },
  submittedDate: {
    color: "#666",
    fontSize: moderateScale(12),
    marginVertical: verticalScale(12),
  },
  managerUpdateContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  managerUpdateBar: {
    width: scale(4),
    backgroundColor: "#2196F3",
    borderRadius: scale(2),
    marginRight: scale(12),
    alignSelf: "stretch",
    minHeight: verticalScale(40),
  },
  managerUpdateContent: {
    flex: 1,
  },
  managerUpdateTitle: {
    color: "#666",
    marginBottom: verticalScale(4),
    fontWeight: "500",
    fontSize: moderateScale(12),
  },
  managerUpdateText: {
    color: "#333",
    fontSize: moderateScale(14),
  },
});

export default MaintenanceCard;
