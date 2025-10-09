import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const UnitDetailsSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerCard}>
        <Skeleton
          width="60%"
          height={verticalScale(28)}
          borderRadius={8}
          animated={true}
          style={styles.titleSkeleton}
        />
        <View style={styles.statusRow}>
          <Skeleton
            width={moderateScale(80)}
            height={verticalScale(24)}
            borderRadius={12}
            animated={true}
          />
          <Skeleton
            width={moderateScale(60)}
            height={verticalScale(24)}
            borderRadius={12}
            animated={true}
          />
        </View>
        <View style={styles.imageContainer}>
          <Skeleton
            height={verticalScale(180)}
            borderRadius={8}
            animated={true}
            style={styles.imageSkeleton}
          />
          <Skeleton
            height={verticalScale(180)}
            borderRadius={8}
            animated={true}
            style={styles.imageSkeleton}
          />
        </View>
      </View>

      {/* Unit Details Card */}
      <View style={styles.card}>
        <Skeleton
          width="40%"
          height={verticalScale(20)}
          borderRadius={6}
          animated={true}
          style={styles.sectionTitle}
        />
        {Array.from({ length: 7 }).map((_, index) => (
          <View key={index} style={styles.detailRow}>
            <Skeleton
              width="35%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
            <Skeleton
              width="50%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
          </View>
        ))}
      </View>

      {/* Financial Details Card */}
      <View style={styles.card}>
        <Skeleton
          width="50%"
          height={verticalScale(20)}
          borderRadius={6}
          animated={true}
          style={styles.sectionTitle}
        />
        {Array.from({ length: 3 }).map((_, index) => (
          <View key={index} style={styles.detailRow}>
            <Skeleton
              width="40%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
            <Skeleton
              width="45%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
          </View>
        ))}
      </View>

      {/* Tenant Information Card */}
      <View style={styles.card}>
        <Skeleton
          width="60%"
          height={verticalScale(20)}
          borderRadius={6}
          animated={true}
          style={styles.sectionTitle}
        />
        {Array.from({ length: 3 }).map((_, index) => (
          <View key={index} style={styles.detailRow}>
            <Skeleton
              width="30%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
            <Skeleton
              width="60%"
              height={verticalScale(16)}
              borderRadius={4}
              animated={true}
            />
          </View>
        ))}
        <View style={styles.tenantActions}>
          <Skeleton
            width="48%"
            height={verticalScale(36)}
            borderRadius={25}
            animated={true}
          />
          <Skeleton
            width="48%"
            height={verticalScale(36)}
            borderRadius={25}
            animated={true}
          />
        </View>
      </View>
      <View style={styles.editUnitContainer}>
        <Skeleton width="100%" height={verticalScale(40)} borderRadius={25} />
      </View>
    </View>
  );
};

export default UnitDetailsSkeleton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: moderateScale(16),
  },
  headerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(10),
    padding: moderateScale(20),
    marginBottom: verticalScale(30),
  },
  titleSkeleton: {
    marginBottom: verticalScale(16),
  },
  statusRow: {
    flexDirection: "row",
    gap: moderateScale(12),
  },
  imageSkeleton: {
    marginTop: verticalScale(20),
    width: "50%",
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(10),
    padding: moderateScale(20),
    marginBottom: verticalScale(30),
  },
  sectionTitle: {
    marginBottom: verticalScale(16),
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(12),
  },
  tenantActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(16),
  },
  editUnitContainer: {
    marginBottom: verticalScale(30),
    paddingHorizontal: moderateScale(4),
  },
  imageContainer: {
    flexDirection: "row",
    gap: scale(10),
  },
});
