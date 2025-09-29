import { ProgressItem } from "@/types/maintenance";
import React from "react";
import { StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { TimelineItem } from "./TimelineItem";

interface Props {
  progressData: ProgressItem[];
}

export const MaintenanceTimeline: React.FC<Props> = ({ progressData }) => {
  if (progressData.length === 0) return null;

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Title
        title="Maintenance Progress"
        titleStyle={styles.progressCardTitle}
      />
      <Card.Content style={styles.timelineContainer}>
        {progressData.map((item) => (
          <TimelineItem key={item.id} item={item} />
        ))}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  progressCardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2c3e50",
    marginTop: verticalScale(8),
  },
  timelineContainer: {
    paddingVertical: verticalScale(8),
  },
});
