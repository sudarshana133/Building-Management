import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Card } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

export const LoadingSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Unit Details Skeleton */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          {/* Header Skeleton */}
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <Skeleton width={24} height={24} borderRadius={12} animated />
              <View style={styles.headerInfo}>
                <Skeleton
                  width="60%"
                  height={24}
                  animated
                  style={{ marginBottom: 8 }}
                />
                <Skeleton width="40%" height={16} animated />
              </View>
            </View>
            <Skeleton width={80} height={28} borderRadius={14} animated />
          </View>

          {/* Apartment Info Skeleton */}
          <View style={styles.apartmentRow}>
            <Skeleton width={24} height={24} borderRadius={12} animated />
            <View style={styles.apartmentContent}>
              <Skeleton
                width="50%"
                height={18}
                animated
                style={{ marginBottom: 4 }}
              />
              <Skeleton width="80%" height={14} animated />
            </View>
          </View>

          {/* Dates Skeleton */}
          <View style={styles.dateRow}>
            <View style={styles.dateItem}>
              <Skeleton
                width="60%"
                height={14}
                animated
                style={{ marginBottom: 4 }}
              />
              <Skeleton width="80%" height={18} animated />
            </View>
            <View style={styles.dateItem}>
              <Skeleton
                width="60%"
                height={14}
                animated
                style={{ marginBottom: 4 }}
              />
              <Skeleton width="80%" height={18} animated />
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Landlord Details Skeleton */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Skeleton
            width="40%"
            height={20}
            animated
            style={{ marginBottom: 16 }}
          />
          <View style={styles.landlordRow}>
            <Skeleton width={48} height={48} borderRadius={24} animated />
            <View style={styles.landlordContent}>
              <Skeleton
                width="70%"
                height={18}
                animated
                style={{ marginBottom: 4 }}
              />
              <Skeleton
                width="90%"
                height={14}
                animated
                style={{ marginBottom: 2 }}
              />
              <Skeleton width="60%" height={14} animated />
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Description Skeleton */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Skeleton
            width="40%"
            height={20}
            animated
            style={{ marginBottom: 16 }}
          />
          <Skeleton
            width="100%"
            height={16}
            animated
            style={{ marginBottom: 8 }}
          />
          <Skeleton
            width="100%"
            height={16}
            animated
            style={{ marginBottom: 8 }}
          />
          <Skeleton width="60%" height={16} animated />
        </Card.Content>
      </Card>

      {/* Progress Skeleton */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Skeleton
            width="50%"
            height={20}
            animated
            style={{ marginBottom: 16 }}
          />
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.timelineItem}>
              <Skeleton width={32} height={32} borderRadius={16} animated />
              <View style={styles.timelineContent}>
                <Skeleton
                  width="70%"
                  height={18}
                  animated
                  style={{ marginBottom: 4 }}
                />
                <Skeleton
                  width="90%"
                  height={14}
                  animated
                  style={{ marginBottom: 2 }}
                />
                <Skeleton width="50%" height={14} animated />
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  headerInfo: {
    marginLeft: scale(12),
    flex: 1,
  },
  apartmentRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scale(12),
  },
  apartmentContent: {
    marginLeft: 16,
    flex: 1,
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateItem: {
    flex: 1,
  },
  landlordRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  landlordContent: {
    marginLeft: 16,
    flex: 1,
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 16,
  },
  timelineContent: {
    marginLeft: 16,
    flex: 1,
  },
});
