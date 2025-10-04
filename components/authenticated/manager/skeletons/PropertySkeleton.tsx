import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const skeletonCardCount = 3;

const PropertySkeleton: React.FC = () => (
  <ScrollView
    contentContainerStyle={styles.scrollContent}
    style={styles.scroll}
    showsVerticalScrollIndicator={false}
  >
    {Array.from({ length: skeletonCardCount }).map((_, idx) => (
      <View style={styles.card} key={idx}>
        {/* Title, subtitle, address */}
        <Skeleton
          width="60%"
          height={scale(19)}
          borderRadius={7}
          animated
          style={styles.title}
        />
        <Skeleton
          width="35%"
          height={scale(13)}
          borderRadius={6}
          animated
          style={styles.subtitle}
        />
        <Skeleton
          width="80%"
          height={scale(13)}
          borderRadius={6}
          animated
          style={styles.address}
        />

        {/* Images Row */}
        <View style={styles.imagesRow}>
          {Array.from({ length: 3 }).map((_, idx2) => (
            <Skeleton
              key={idx2}
              width={scale(140)}
              height={scale(200)}
              borderRadius={12}
              animated
              style={idx2 > 0 ? styles.imageGap : undefined}
            />
          ))}
        </View>

        {/* Stats (units/tenants) */}
        <View style={styles.statsRow}>
          <Skeleton
            width={scale(60)}
            height={scale(17)}
            borderRadius={7}
            animated
          />
          <Skeleton
            width={scale(60)}
            height={scale(17)}
            borderRadius={7}
            animated
            style={styles.statGap}
          />
        </View>

        {/* 3 icon buttons */}
        <View style={styles.actionsRow}>
          <Skeleton
            width={scale(93)}
            height={scale(38)}
            borderRadius={16}
            animated
          />
          <Skeleton
            width={scale(93)}
            height={scale(38)}
            borderRadius={16}
            animated
            style={styles.actionGap}
          />
          <Skeleton
            width={scale(93)}
            height={scale(38)}
            borderRadius={16}
            animated
            style={styles.actionGap}
          />
        </View>

        {/* Features (bed/bath/sqft) */}
        <View style={styles.featuresRow}>
          <Skeleton
            width={scale(85)}
            height={scale(27)}
            borderRadius={10}
            animated
          />
          <Skeleton
            width={scale(85)}
            height={scale(27)}
            borderRadius={10}
            animated
            style={styles.featureGap}
          />
          <Skeleton
            width={scale(85)}
            height={scale(27)}
            borderRadius={10}
            animated
            style={styles.featureGap}
          />
        </View>

        {/* View Details button */}
        <View style={styles.viewDetailsRow}>
          <Skeleton width="50%" height={scale(30)} borderRadius={10} animated />
          <Skeleton width="50%" height={scale(30)} borderRadius={10} animated />
        </View>
      </View>
    ))}
  </ScrollView>
);

export default PropertySkeleton;

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(28),
    paddingHorizontal: scale(15),
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(14),
    marginBottom: verticalScale(20),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: theme.colors.secondaryBackground,
  },
  title: {
    marginBottom: verticalScale(4),
    marginTop: verticalScale(2),
  },
  subtitle: {
    marginBottom: verticalScale(3),
  },
  address: {
    marginBottom: verticalScale(11),
  },
  imagesRow: {
    flexDirection: "row",
    gap: scale(10),
    marginBottom: verticalScale(12),
    marginTop: verticalScale(3),
    justifyContent: "flex-start",
  },
  imageGap: {
    marginLeft: scale(11),
  },
  statsRow: {
    flexDirection: "row",
    gap: scale(8),
    marginBottom: verticalScale(12),
  },
  statGap: {
    marginLeft: scale(16),
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
    marginTop: verticalScale(5),
  },
  actionGap: {
    marginLeft: scale(10),
  },
  featuresRow: {
    flexDirection: "row",
    gap: scale(7),
    marginBottom: verticalScale(11),
    marginTop: verticalScale(2),
  },
  featureGap: {
    marginLeft: scale(9),
  },
  viewDetailsRow: {
    alignItems: "center",
    marginTop: verticalScale(5),
    marginBottom: verticalScale(2),
    display: "flex",
    flexDirection: "row",
    gap: scale(8)
  },
});
