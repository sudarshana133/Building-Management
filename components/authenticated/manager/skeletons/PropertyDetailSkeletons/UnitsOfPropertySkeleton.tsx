import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const renderUnitItem = (index: number) => (
  <View key={index} style={styles.unitItem}>
    <View style={styles.unitInfo}>
      <View style={styles.unitHeader}>
        <Skeleton
          width="80%"
          height={moderateScale(18)}
          borderRadius={6}
          animated
          style={{ marginBottom: verticalScale(4) }}
        />
        <Skeleton
          width="50%"
          height={moderateScale(14)}
          borderRadius={6}
          animated
        />
      </View>
      <View style={styles.unitRight}>
        <Skeleton
          width={scale(80)}
          height={moderateScale(24)}
          borderRadius={12}
          animated
          style={{ marginBottom: verticalScale(4) }}
        />
        <Skeleton
          width={scale(50)}
          height={moderateScale(16)}
          borderRadius={6}
          animated
        />
      </View>
    </View>
    <View style={styles.unitActions}>
      <Skeleton
        width={scale(100)}
        height={verticalScale(30)}
        borderRadius={15}
        animated
      />
      <Skeleton
        width={scale(100)}
        height={verticalScale(30)}
        borderRadius={15}
        animated
      />
    </View>
  </View>
);

const UnitsOfPropertySkeleton = () => {
  return (
    <View style={styles.card}>
      <Skeleton
        width="40%"
        height={moderateScale(20)}
        borderRadius={6}
        animated
        style={{ marginBottom: verticalScale(16) }}
      />
      {renderUnitItem(1)}
      {renderUnitItem(2)}
    </View>
  );
};

export default UnitsOfPropertySkeleton;

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 2,
    padding: scale(16),
  },
  unitItem: {
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginBottom: verticalScale(12),
  },
  unitInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  unitHeader: {
    flex: 1,
  },
  unitRight: {
    alignItems: "flex-end",
  },
  unitActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: verticalScale(12),
    gap: scale(10),
  },
});