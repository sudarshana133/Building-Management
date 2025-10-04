import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const TenantsSkeleton: React.FC = () => (
  <View style={styles.card}>
    {/* Row: Avatar, Title, Subtitle */}
    <View style={styles.topRow}>
      <Skeleton
        width={scale(54)}
        height={scale(54)}
        borderRadius={27}
        animated
      />
      <View style={styles.titleBlock}>
        <Skeleton
          width={scale(120)}
          height={scale(18)}
          borderRadius={6}
          animated
          style={styles.skeletonGapXs}
        />
        <Skeleton
          width={scale(90)}
          height={scale(14)}
          borderRadius={6}
          animated
        />
      </View>
    </View>
    {/* Date range */}
    <View style={styles.infoRow}>
      <Skeleton
        width={scale(22)}
        height={scale(22)}
        borderRadius={6}
        animated
      />
      <Skeleton
        width={scale(160)}
        height={scale(16)}
        borderRadius={6}
        animated
        style={styles.skeletonGapSm}
      />
    </View>
    {/* Amount row */}
    <View style={styles.infoRow}>
      <Skeleton
        width={scale(22)}
        height={scale(22)}
        borderRadius={6}
        animated
      />
      <Skeleton
        width={scale(100)}
        height={scale(16)}
        borderRadius={6}
        animated
        style={styles.skeletonGapSm}
      />
    </View>
    {/* Paid on row and "View Details" */}
    <View style={styles.paidDetailsRow}>
      <Skeleton
        width={scale(105)}
        height={scale(15)}
        borderRadius={6}
        animated
      />
      <View style={{ flex: 1 }} />
      <Skeleton
        width={scale(80)}
        height={scale(18)}
        borderRadius={6}
        animated
      />
    </View>
  </View>
);

const TenantsSkeletons: React.FC = () => (
  <ScrollView style={{ marginTop: verticalScale(16) }}>
    {Array.from({ length: 5 }).map((_, idx) => (
      <TenantsSkeleton key={idx} />
    ))}
  </ScrollView>
);

export default TenantsSkeletons;

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(18),
    padding: moderateScale(18),
    marginVertical: verticalScale(8),
    marginHorizontal: moderateScale(16),
    borderWidth: 1,
    borderColor: "#EBEFFA",
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 7,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  titleBlock: {
    marginLeft: scale(17),
    justifyContent: "center",
    flex: 1,
  },
  skeletonGapXs: {
    marginBottom: verticalScale(7),
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(6),
    marginLeft: scale(2),
  },
  skeletonGapSm: {
    marginLeft: scale(8),
  },
  paidDetailsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(5),
    marginLeft: scale(2),
  },
});
