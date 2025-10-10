import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const PropertyOverviewSkeleton = () => {
  return (
    <>
      <View style={styles.card}>
        <Skeleton
          width="100%"
          height={verticalScale(180)}
          borderRadius={8}
          animated
          style={{ marginBottom: verticalScale(12) }}
        />
        <Skeleton
          width="70%"
          height={moderateScale(20)}
          borderRadius={6}
          animated
          style={{ marginBottom: verticalScale(6) }}
        />
        <Skeleton
          width="90%"
          height={moderateScale(16)}
          borderRadius={6}
          animated
          style={{ marginBottom: verticalScale(16) }}
        />
        <View style={styles.statsContainer}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={styles.statItem}>
              <Skeleton
                width="60%"
                height={moderateScale(14)}
                borderRadius={6}
                animated
                style={{ marginBottom: verticalScale(6) }}
              />
              <Skeleton
                width="40%"
                height={moderateScale(20)}
                borderRadius={6}
                animated
              />
            </View>
          ))}
        </View>
      </View>
      <View style={styles.actionsContainer}>
        <Skeleton width="48%" height={verticalScale(40)} borderRadius={12} />
        <Skeleton width="48%" height={verticalScale(40)} borderRadius={12} />
      </View>
    </>
  );
};

export default PropertyOverviewSkeleton;

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 2,
    padding: scale(16),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginTop: verticalScale(8),
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  actionsContainer: {
    marginTop: verticalScale(12),
    paddingHorizontal: moderateScale(12),
    gap: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(6),
  },
});