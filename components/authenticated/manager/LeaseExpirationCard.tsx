import { getUpcomingLeaseExpiration } from "@/api/manager/lease";
import { UpcomingLeaseExpirationData } from "@/api/manager/types";
import { dateFormatFromString } from "@/utils/date-format";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import LeaseExpirationSkeleton from "./skeletons/LeaseExpirationSkeleton";

const LeaseExpirationCard = () => {
  const [leaseExpirationDetails, setLeaseExpirationDetails] = useState<
    UpcomingLeaseExpirationData[] | null
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [months] = useState(3);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const fetchLeaseExpirationDetails = async () => {
        try {
          const response = await getUpcomingLeaseExpiration(months);

          if (!isCancelled) {
            if (response && response.data) {
              setLeaseExpirationDetails(response.data);
            } else {
              setLeaseExpirationDetails(null);
            }
          }
        } catch {
          if (!isCancelled) {
            setLeaseExpirationDetails(null);
          }
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };
      fetchLeaseExpirationDetails();
      return () => {
        isCancelled = true;
      };
    }, [months])
  );

  if (isLoading) {
    return <LeaseExpirationSkeleton />;
  }

  if (!leaseExpirationDetails || leaseExpirationDetails.length === 0) {
    return null;
  }

  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <Text style={styles.cardTitle}>
        Lease Expirations under {months} months
      </Text>
      {leaseExpirationDetails.length > 0 ? (
        leaseExpirationDetails.map((item, index) => (
          <React.Fragment key={item.id}>
            <View style={styles.leaseItemContainer}>
              <View style={styles.metaRow}>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Lease Term</Text>
                  <Text style={styles.metaValue}>
                    {dateFormatFromString(item.startDate)} -{" "}
                    {dateFormatFromString(item.endDate)}
                  </Text>
                </View>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Lease Duration</Text>
                  <Text style={styles.metaValue}>{item.leaseDuration}</Text>
                </View>
              </View>

              {/* Property Info */}
              <View style={styles.propertyInfoRow}>
                {item.propertyImage ? (
                  <Image
                    source={{ uri: item.propertyImage }}
                    style={styles.propertyImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={[styles.propertyImage, styles.placeholderImage]}>
                    <MaterialIcons
                      name="image"
                      size={moderateScale(40)}
                      color="#B0B0B0"
                    />
                  </View>
                )}
                <View style={styles.propertyDetails}>
                  <Text style={styles.propertyName} numberOfLines={1}>
                    {item.propertyName}
                  </Text>
                  <Text style={styles.tenantName}>
                    Tenant: {item.tenantName}
                  </Text>
                  <View style={styles.propertyAddressContainer}>
                    <MaterialIcons
                      name="location-on"
                      size={moderateScale(12)}
                      color="#6B7280"
                    />
                    <Text style={styles.propertyAddress} numberOfLines={1}>
                      {item.propertyAddress}
                    </Text>
                  </View>
                  <Text style={styles.leaseIdText}>{item.leaseId}</Text>
                </View>
              </View>
            </View>
            {index < leaseExpirationDetails.length - 1 && (
              <View style={styles.separator} />
            )}
          </React.Fragment>
        ))
      ) : (
        <Text style={styles.emptyText}>
          No upcoming lease expirations in the next {months} months.
        </Text>
      )}
    </View>
  );
};

export default LeaseExpirationCard;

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
  cardTitle: {
    fontSize: moderateScale(17),
    fontWeight: "600",
    color: "#2F61D5",
    marginBottom: verticalScale(8),
    letterSpacing: 0.1,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: verticalScale(13),
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: moderateScale(13),
    color: "#9CA3AF",
    marginBottom: verticalScale(2),
  },
  metaValue: {
    fontSize: moderateScale(14),
    color: "#1A1A3C",
    fontWeight: "500",
  },
  propertyInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(3),
  },
  propertyImage: {
    width: scale(80),
    height: scale(80),
    borderRadius: moderateScale(12),
    backgroundColor: "#F6F6F9",
    marginRight: scale(13),
  },
  placeholderImage: {
    // These styles are applied when no image URI is present
    justifyContent: "center", // Center the icon horizontally
    alignItems: "center", // Center the icon vertically
    borderWidth: 1, // Add a subtle border
    borderColor: "#E0E0E0", // Light gray border color
  },
  propertyDetails: {
    flex: 1,
    justifyContent: "center",
  },
  propertyName: {
    fontSize: moderateScale(15),
    color: "#1A1A3C",
    fontWeight: "600",
    marginBottom: verticalScale(2),
  },
  tenantName: {
    fontSize: moderateScale(13),
    color: "#4B5563",
    fontWeight: "500",
    marginBottom: verticalScale(3),
  },
  leaseIdText: {
    fontSize: moderateScale(12),
    color: "#6B6D7B",
    fontWeight: "400",
  },
  propertyAddressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(3),
  },
  propertyAddress: {
    fontSize: moderateScale(12),
    color: "#6B7280",
    fontWeight: "400",
    marginLeft: scale(4),
    flexShrink: 1,
  },
  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: verticalScale(10),
  },
  emptyText: {
    textAlign: "center",
    fontSize: moderateScale(14),
    color: "#6B7280",
  },
});
