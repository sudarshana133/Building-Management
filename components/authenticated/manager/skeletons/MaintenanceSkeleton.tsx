import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Surface } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

const MaintenanceCardSkeleton = ({ index }: { index: number }) => (
  <Surface key={`skeleton-${index}`} style={styles.skeletonCard} elevation={1}>
    <View style={styles.skeletonHeader}>
      <Skeleton width={48} height={48} borderRadius={24} animated={true} />
      <View style={styles.skeletonHeaderContent}>
        <Skeleton
          width="60%"
          height={18}
          borderRadius={4}
          animated={true}
          style={{ marginBottom: verticalScale(6) }}
        />
        <Skeleton width="40%" height={14} borderRadius={4} animated={true} />
      </View>
      <Skeleton width={70} height={28} borderRadius={14} animated={true} />
    </View>
    <Skeleton
      width="100%"
      height={16}
      borderRadius={4}
      animated={true}
      style={{ marginTop: verticalScale(12) }}
    />
    <Skeleton
      width="30%"
      height={12}
      borderRadius={4}
      animated={true}
      style={{ marginTop: verticalScale(16) }}
    />
  </Surface>
);

const MaintenanceSkeleton = () => {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContainer}
    >
      {[1, 2, 3].map((index) => (
        <MaintenanceCardSkeleton key={index} index={index} />
      ))}
    </ScrollView>
  );
};
export default MaintenanceSkeleton;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  listContainer: { paddingBottom: verticalScale(20) },
  skeletonCard: {
    marginHorizontal: scale(16),
    marginTop: scale(16),
    backgroundColor: "#FFFFFF",
    padding: scale(16),
    borderRadius: scale(12),
  },
  skeletonHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  skeletonHeaderContent: {
    flex: 1,
    marginLeft: scale(12),
    marginRight: scale(12),
  },
});