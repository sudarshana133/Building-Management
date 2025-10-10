import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const renderListItem = (index: number) => (
  <View key={index} style={styles.listItem}>
    <Skeleton
      width={scale(32)}
      height={scale(32)}
      borderRadius={16}
      animated
    />
    <View style={styles.listItemContent}>
      <Skeleton
        width="80%"
        height={moderateScale(16)}
        borderRadius={6}
        animated
        style={{ marginBottom: verticalScale(6) }}
      />
      <Skeleton width="60%" height={moderateScale(14)} borderRadius={6} animated />
    </View>
    <Skeleton
      width={scale(50)}
      height={moderateScale(28)}
      borderRadius={8}
      animated
    />
  </View>
);

const RecentMaintenanceSkeleton = () => {
  return (
    <View style={styles.card}>
      <Skeleton
        width="60%"
        height={moderateScale(20)}
        borderRadius={6}
        animated
        style={{ marginBottom: verticalScale(16) }}
      />
      {renderListItem(1)}
      {renderListItem(2)}
    </View>
  );
};

export default RecentMaintenanceSkeleton;

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 2,
    padding: scale(16),
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginBottom: verticalScale(12),
  },
  listItemContent: {
    flex: 1,
    marginHorizontal: scale(12),
  },
});