import { getStatusColor } from "@/utils/status";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Card, Chip, Icon, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceCardProps {
  title: string;
  status: string;
  category: string;
  description: string;
  images: (string | number)[];
  submittedDate: string;
  managerUpdate?: string;
}

const MaintenanceCard: React.FC<MaintenanceCardProps> = ({
  title,
  status,
  category,
  description,
  images,
  submittedDate,
  managerUpdate,
}) => {
  return (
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
            {status}
          </Chip>
        </View>

        {/* Description */}
        <Text variant="bodyMedium" style={styles.description}>
          {description}
        </Text>

        {/* Images Section */}
        {images && images.length > 0 && (
          <View style={styles.imagesContainer}>
            {images.slice(0, 3).map((imageUrl, index) => (
              <View
                key={index}
                style={[
                  styles.imageWrapper,
                  index === 2 && styles.thirdImageWrapper,
                ]}
              >
                <Image
                  source={
                    typeof imageUrl === "string" ? { uri: imageUrl } : imageUrl
                  }
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>
            ))}
          </View>
        )}

        {/* Submitted Date */}
        <Text variant="bodySmall" style={styles.submittedDate}>
          Submitted: {submittedDate}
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
    marginBottom: verticalScale(16),
    lineHeight: verticalScale(20),
    fontSize: moderateScale(14),
  },
  imagesContainer: {
    flexDirection: "row",
    marginBottom: verticalScale(16),
    height: scale(100),
    paddingRight: scale(8),
  },
  imageWrapper: {
    width: scale(100),
    height: scale(100),
    marginRight: scale(8),
    borderRadius: scale(8),
    overflow: "hidden",
  },
  thirdImageWrapper: {
    width: scale(80),
  },
  image: {
    width: "100%",
    height: "100%",
  },
  submittedDate: {
    color: "#666",
    marginBottom: verticalScale(12),
    fontSize: moderateScale(12),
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
