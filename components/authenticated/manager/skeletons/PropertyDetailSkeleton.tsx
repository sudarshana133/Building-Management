import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const PropertyDetailsSkeleton = () => {
  const renderListItem = (index: number) => (
    <View key={index} style={styles.listItem}>
      <Skeleton
        width={scale(40)}
        height={scale(40)}
        borderRadius={20}
        animated
      />
      <View style={styles.listItemContent}>
        <Skeleton
          width="70%"
          height={moderateScale(16)}
          borderRadius={6}
          animated
          style={{ marginBottom: verticalScale(6) }}
        />
        <Skeleton width="50%" height={moderateScale(14)} borderRadius={6} animated />
      </View>
      <Skeleton
        width={scale(60)}
        height={moderateScale(24)}
        borderRadius={12}
        animated
      />
    </View>
  );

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

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Property Overview Card */}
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

      {/* Tenants & Maintenance Cards */}
      {[1, 2].map((i) => (
        <View key={i} style={styles.card}>
          <Skeleton
            width="50%"
            height={moderateScale(20)}
            borderRadius={6}
            animated
            style={{ marginBottom: verticalScale(16) }}
          />
          {renderListItem(1)}
          {renderListItem(2)}
        </View>
      ))}

      {/* Unit Status Card */}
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
    </ScrollView>
  );
};

export default PropertyDetailsSkeleton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    paddingVertical: scale(12),
    paddingBottom: verticalScale(32),
  },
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