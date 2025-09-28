// TenantDetailsSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { View } from "react-native";
import {
  ScaledSheet,
  moderateScale,
  scale,
  verticalScale,
} from "react-native-size-matters";

const TenantDetailsSkeleton: React.FC = () => (
  <View style={styles.container}>
    {/* Profile Card Skeleton */}
    <View style={styles.profileCard}>
      <View style={styles.profileHeader}>
        {/* Avatar */}
        <Skeleton
          width={scale(64)}
          height={scale(64)}
          borderRadius={32}
          animated
        />
        <View style={styles.profileInfo}>
          <Skeleton
            width="60%"
            height={moderateScale(22)}
            borderRadius={6}
            style={{ marginBottom: verticalScale(8) }}
            animated
          />
          <Skeleton
            width="36%"
            height={moderateScale(16)}
            borderRadius={6}
            style={{ marginBottom: verticalScale(8) }}
            animated
          />
        </View>
      </View>
      {/* Contact Info Skeleton */}
      <View style={styles.contactInfo}>
        <Skeleton
          width="80%"
          height={moderateScale(16)}
          borderRadius={6}
          style={{ marginBottom: verticalScale(8) }}
          animated
        />
        <Skeleton
          width="55%"
          height={moderateScale(16)}
          borderRadius={6}
          style={{ marginBottom: verticalScale(8) }}
          animated
        />
        <Skeleton
          width="80%"
          height={moderateScale(16)}
          borderRadius={6}
          style={{ marginBottom: verticalScale(8) }}
          animated
        />
      </View>
    </View>

    {/* Property Info Card Skeleton */}
    <View style={styles.sectionCard}>
      <Skeleton
        width="40%"
        height={moderateScale(20)}
        borderRadius={6}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
      <Skeleton
        width="65%"
        height={moderateScale(18)}
        borderRadius={6}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
      {/* Unit Skeletons */}
      <View style={styles.unitsContainer}>
        {[1, 2].map((idx) => (
          <View style={styles.unitCard} key={idx}>
            <Skeleton
              width="30%"
              height={moderateScale(16)}
              borderRadius={8}
              style={{ marginBottom: verticalScale(8) }}
              animated
            />
            <Skeleton
              width={scale(44)}
              height={moderateScale(22)}
              borderRadius={8}
              style={{ marginBottom: verticalScale(8) }}
              animated
            />
          </View>
        ))}
      </View>
    </View>

    {/* Contract & Payment Info Skeleton (excluding payment cards) */}
    <View style={styles.sectionCard}>
      <Skeleton
        width="35%"
        height={moderateScale(20)}
        borderRadius={6}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
      <Skeleton
        width="45%"
        height={moderateScale(16)}
        borderRadius={6}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
      <Skeleton
        width="44%"
        height={moderateScale(16)}
        borderRadius={6}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
    </View>

    {/* Action Buttons Skeleton */}
    <View style={styles.actionButtons}>
      <Skeleton
        width="95%"
        height={verticalScale(40)}
        borderRadius={12}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
      <Skeleton
        width="95%"
        height={verticalScale(40)}
        borderRadius={12}
        style={{ marginBottom: verticalScale(8) }}
        animated
      />
    </View>
  </View>
);

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(32),
    backgroundColor: "#F7FAFA",
  },
  profileCard: {
    backgroundColor: "#FFF",
    borderRadius: scale(16),
    marginBottom: verticalScale(20),
    padding: scale(20),
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(24),
    gap: scale(16),
  },
  profileInfo: { flex: 1 },
  contactInfo: {
    gap: verticalScale(12),
  },
  sectionCard: {
    backgroundColor: "#FFF",
    borderRadius: scale(16),
    marginBottom: verticalScale(20),
    padding: scale(20),
  },
  unitsContainer: {
    gap: verticalScale(12),
    marginTop: verticalScale(10),
  },
  unitCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F1F4F6",
    borderRadius: scale(12),
    padding: scale(16),
  },
  actionButtons: {
    gap: verticalScale(12),
    marginTop: verticalScale(8),
  },
});

export default TenantDetailsSkeleton;
