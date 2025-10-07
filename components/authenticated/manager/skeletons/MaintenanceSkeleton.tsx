import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Surface } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const FilterAccordionSkeleton = () => (
  <Surface style={styles.skeletonFilterPanel} elevation={0}>
    <View style={styles.filterHeaderRow}>
      <Skeleton width={70} height={18} borderRadius={6} animated={true} />
      <Skeleton width={26} height={26} borderRadius={13} animated={true} />
    </View>
    <View style={styles.filterRow}>
      <Skeleton
        width={55}
        height={12}
        borderRadius={6}
        animated={true}
        style={{ marginBottom: 8 }}
      />
      <Skeleton width="100%" height={38} borderRadius={19} animated={true} />
    </View>
    <View style={styles.filterRow}>
      <Skeleton
        width={55}
        height={12}
        borderRadius={6}
        animated={true}
        style={{ marginBottom: 8 }}
      />
      <Skeleton width="100%" height={38} borderRadius={19} animated={true} />
    </View>
    <View style={styles.filterRow}>
      <Skeleton
        width={55}
        height={12}
        borderRadius={6}
        animated={true}
        style={{ marginBottom: 8 }}
      />
      <Skeleton width="100%" height={38} borderRadius={19} animated={true} />
    </View>
  </Surface>
);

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
      <FilterAccordionSkeleton />
      <View style={styles.searchBarSkeletonWrap}>
        <Skeleton width="100%" height={42} borderRadius={12} animated={true} />
      </View>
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
  skeletonFilterPanel: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginTop: 12,
    marginHorizontal: moderateScale(8),
  },
  filterHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  filterRow: {
    marginBottom: 12,
  },
  searchBarSkeletonWrap: {
    marginHorizontal: scale(16),
    marginVertical: scale(10),
  },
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
