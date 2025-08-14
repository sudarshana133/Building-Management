import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";
import ActiveMaintenaceCard from "../shared/ActiveMaintenaceCard";

interface LeaseSummaryProps {
  image?: string;
  address: string;
  dates: string;
  openRequests: number;
  recentIssue: string;
  recentUser: string;
  timeAgo: string;
}

export default function LeaseSummary({
  image,
  address,
  dates,
  openRequests,
  recentIssue,
  recentUser,
  timeAgo,
}: LeaseSummaryProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lease Summary</Text>
      <Card style={styles.card} mode="elevated">
        <View style={styles.row}>
          <Image
            source={
              image
                ? { uri: image }
                : require("@/assets/images/dummy/image.png")
            }
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Sunset Apartments</Text>
            <Text style={styles.address}>{address}</Text>
            <Text style={styles.dates}>{dates}</Text>
          </View>
        </View>
        <ActiveMaintenaceCard
          openRequests={openRequests}
          recentIssue={recentIssue}
          recentUser={recentUser}
          timeAgo={timeAgo}
          isPaddingRequired={true}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  header: {
    fontSize: scale(16),
    fontWeight: "bold",
    marginBottom: verticalScale(13),
    color: "#2F61D5",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(12),
    padding: scale(12),
  },
  row: {
    flexDirection: "row",
    gap: scale(12),
    marginBottom: verticalScale(12),
    alignItems: "center",
  },
  image: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(8),
  },
  title: {
    fontWeight: "bold",
    fontSize: scale(14),
    marginBottom: scale(2),
    color: "#2F61D5",
  },
  address: {
    color: "#444",
    fontSize: scale(12),
    width: scale(200),
    marginBottom: scale(2),
  },
  dates: {
    color: "#888",
    fontSize: scale(11),
  },
});
