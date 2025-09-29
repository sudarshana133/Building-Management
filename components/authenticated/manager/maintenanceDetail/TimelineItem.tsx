import { ProgressItem } from "@/types/maintenance";
import { getStatusColor, getStatusIcon } from "@/utils/status";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Props {
  item: ProgressItem;
}

export const TimelineItem: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.timelineItemContainer}>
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
};

const styles = StyleSheet.create({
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
});
