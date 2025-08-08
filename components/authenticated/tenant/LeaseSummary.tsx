import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Avatar, Card, Text, TouchableRipple } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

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

        <View style={styles.boxContainer}>
          {/* Left Box */}
          <Card style={styles.innerCard} mode="contained">
            <Text style={styles.label}>Open Maintenance Request</Text>
            <Text style={styles.value}>{openRequests}</Text>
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
          </Card>

          {/* Right Box */}
          <Card style={styles.innerCard} mode="contained">
            <View style={styles.issueHeader}>
              <Avatar.Image
                size={scale(24)}
                source={require("@/assets/images/dummy/avatar.png")}
              />
              <Text style={styles.recentUser}>{recentUser}</Text>
              <Text style={styles.timeAgo}>{timeAgo}</Text>
            </View>
            <Text style={styles.issue}>{recentIssue}</Text>
          </Card>
        </View>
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
  boxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(8),
  },
  innerCard: {
    flex: 1,
    padding: scale(10),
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
    marginBottom: scale(4),
  },
  value: {
    fontSize: scale(20),
    fontWeight: "bold",
    color: "#1A1A3C",
  },
  addBtn: {
    backgroundColor: "#2F61D5",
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
  },
});
