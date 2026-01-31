import {
  getLatestOpenRequestMessage,
  getOpenRequestCount,
} from "@/api/manager/maintenance";
import { LatestOpenRequestMessage } from "@/api/manager/types";
import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Avatar, Card, TouchableRipple } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface ActiveMaintenaceCardProps {
  isPaddingRequired?: boolean;
}

const getTimeDifference = (notificationDate: Date | string) => {
  const date =
    typeof notificationDate === "string"
      ? new Date(notificationDate)
      : notificationDate;

  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    return "Unknown time";
  }

  const now = new Date();
  const diffInSeconds = (now.getTime() - date.getTime()) / 1000;

  if (diffInSeconds < 0) {
    return "In the future"; // Or handle as you see fit
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInDays > 0) {
    return `${diffInDays} Day${diffInDays > 1 ? "s" : ""} ago`;
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
  } else if (diffInMinutes > 0) {
    return `${diffInMinutes} min${diffInMinutes > 1 ? "s" : ""} ago`;
  } else {
    return "Just now";
  }
};

const ActiveMaintenaceCard = ({
  isPaddingRequired = false,
}: ActiveMaintenaceCardProps) => {
  const [openRequestsCount, setOpenRequestsCount] = useState(0);
  const [latestRequest, setLatestRequest] =
    useState<LatestOpenRequestMessage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [count, latest] = await Promise.all([
        getOpenRequestCount(),
        getLatestOpenRequestMessage(),
      ]);
      setOpenRequestsCount(count);
      setLatestRequest(latest);
    } catch (error) {
      console.error("Failed to fetch maintenance data:", error);
      setOpenRequestsCount(0);
      setLatestRequest(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      if (isActive) {
        fetchData();
      }

      return () => {
        isActive = false;
      };
    }, [fetchData]),
  );

  if (openRequestsCount === 0) {
    return null;
  }

  return (
    <View
      style={[
        styles.boxContainer,
        !isPaddingRequired && { paddingHorizontal: scale(15) },
      ]}
    >
      {/* Left Box */}
      <Card style={styles.innerCard} mode="contained">
        <View
          style={{
            borderRadius: "50%",
            backgroundColor: theme.colors.primary,
            width: scale(40),
            height: scale(40),
            marginTop: scale(10),
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Feather name="tool" size={24} color="white" />
        </View>
        <Text style={styles.label}>Open Maintenance Request</Text>
        {!isLoading ? (
          <Text style={styles.value}>{openRequestsCount}</Text>
        ) : (
          <Skeleton
            width={scale(50)}
            height={moderateScale(24)}
            animated={true}
          />
        )}
        {isPaddingRequired && (
          <TouchableRipple
            onPress={() => {}}
            borderless={false}
            rippleColor="rgba(255,255,255,0.3)"
            style={styles.rippleWrapper}
          >
            <View style={styles.addBtn}>
              <Text style={styles.addText}>Add Request</Text>
            </View>
          </TouchableRipple>
        )}
      </Card>

      {/* Right Box */}
      {isLoading ? (
        <Card style={styles.innerCard} mode="contained">
          <View style={styles.issueHeader}>
            <Skeleton width={24} height={24} borderRadius={12} animated />
            <Skeleton
              width="60%"
              height={14}
              animated
              style={{ flex: 1, marginLeft: scale(6) }}
            />
            <Skeleton width="20%" height={12} animated />
          </View>
          <Skeleton
            width="100%"
            height={14}
            animated
            style={{ marginTop: verticalScale(4) }}
          />
        </Card>
      ) : (
        latestRequest && (
          <Card style={styles.innerCard} mode="contained">
            <View style={styles.issueHeader}>
              {latestRequest.tenantPhoto && (
                <Avatar.Image
                  size={scale(24)}
                  source={{ uri: latestRequest.tenantPhoto }}
                />
              )}
              <Text style={styles.recentUser}>{latestRequest.tenantName}</Text>
              <Text style={styles.timeAgo}>
                {getTimeDifference(latestRequest.time)}
              </Text>
            </View>
            <Text style={styles.issue} numberOfLines={4}>
              {latestRequest.maintenanceRequestDescription}
            </Text>
          </Card>
        )
      )}
    </View>
  );
};
export default ActiveMaintenaceCard;
const styles = StyleSheet.create({
  boxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(8),
  },
  innerCard: {
    flex: 1,
    padding: scale(15),
    borderRadius: scale(10),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  label: {
    fontSize: scale(11),
    color: "#888",
    marginTop: scale(8),
  },
  value: {
    fontSize: scale(20),
    fontWeight: "bold",
    color: "#1A1A3C",
  },
  addBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: scale(10),
    borderRadius: scale(8),
    alignItems: "center",
    marginTop: scale(8),
  },
  addText: {
    color: "white",
    fontSize: scale(12),
    fontWeight: "600",
  },
  rippleWrapper: {
    borderRadius: scale(8),
    paddingVertical: scale(5),
  },
  issueHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    marginBottom: scale(6),
  },
  recentUser: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "#1A1A3C",
    flex: 1,
  },
  timeAgo: {
    fontSize: scale(10),
    color: "#999",
  },
  issue: {
    fontSize: scale(12),
    color: "#333",
    lineHeight: scale(16),
  },
});
