import Skeleton from "@/components/ui/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const LeaseExpirationSkeleton = () => {
  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <Skeleton
        width="60%"
        height={moderateScale(17)}
        borderRadius={6}
        animated
        style={{ marginBottom: verticalScale(12) }}
      />

      {/* Skeleton for lease items */}
      {Array.from({ length: 2 }).map((_, index) => (
        <React.Fragment key={index}>
          <View style={styles.leaseItemContainer}>
            <View style={styles.metaRow}>
              <View style={styles.metaCol}>
                <Skeleton
                  width="50%"
                  height={moderateScale(13)}
                  borderRadius={4}
                  animated
                  style={{ marginBottom: verticalScale(4) }}
                />
                <Skeleton
                  width="80%"
                  height={moderateScale(14)}
                  borderRadius={4}
                  animated
                />
              </View>
              <View style={styles.metaCol}>
                <Skeleton
                  width="60%"
                  height={moderateScale(13)}
                  borderRadius={4}
                  animated
                  style={{ marginBottom: verticalScale(4) }}
                />
                <Skeleton
                  width="40%"
                  height={moderateScale(14)}
                  borderRadius={4}
                  animated
                />
              </View>
            </View>

            {/* Property Info */}
            <View style={styles.propertyInfoRow}>
              <Skeleton
                width={scale(60)}
                height={scale(60)}
                borderRadius={moderateScale(12)}
                animated
              />
              <View style={styles.propertyDetails}>
                <Skeleton
                  width="70%"
                  height={moderateScale(15)}
                  borderRadius={4}
                  animated
                  style={{ marginBottom: verticalScale(4) }}
                />
                <Skeleton
                  width="50%"
                  height={moderateScale(12)}
                  borderRadius={4}
                  animated
                />
              </View>
            </View>
          </View>
          {index < 1 && <View style={styles.separator} />}
        </React.Fragment>
      ))}
    </View>
  );
};

export default LeaseExpirationSkeleton;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFF",
    borderRadius: moderateScale(14),
    padding: scale(16),
    marginVertical: verticalScale(10),
    marginHorizontal: scale(15),
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  leaseItemContainer: {
    marginBottom: verticalScale(15),
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: verticalScale(13),
  },
  metaCol: {
    flex: 1,
    marginRight: scale(10),
  },
  propertyInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(3),
  },
  propertyDetails: {
    flex: 1,
    justifyContent: "center",
    marginLeft: scale(13),
  },
  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: verticalScale(10),
  },
});
