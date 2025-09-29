import { dateFormatFromString } from "@/utils/date-format";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, verticalScale } from "react-native-size-matters";

interface Props {
  submittedDate: string;
  lastUpdate: string;
}

export const DateSection: React.FC<Props> = ({ submittedDate, lastUpdate }) => {
  return (
    <View style={styles.dateRow}>
      <View style={styles.dateItem}>
        <Text variant="bodySmall" style={styles.dateLabel}>
          Submitted:
        </Text>
        <Text variant="bodyLarge" style={styles.dateValue}>
          {dateFormatFromString(submittedDate)}
        </Text>
      </View>
      <View style={styles.dateItem}>
        <Text variant="bodySmall" style={styles.dateLabel}>
          Last Update:
        </Text>
        <Text variant="bodyLarge" style={styles.dateValue}>
          {dateFormatFromString(lastUpdate)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
});
