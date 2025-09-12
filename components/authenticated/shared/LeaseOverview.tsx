import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Card, Divider, Surface, Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface LeaseOverviewProps {
  image?: string;
  address: string;
  landlord: string;
  leaseTerm: string;
  duration: string;
  rent: string;
  lateCharges: string;
  isHeaderRequired: boolean;
  propertyName: string;
}

export default function LeaseOverview({
  image,
  address,
  landlord,
  leaseTerm,
  duration,
  rent,
  lateCharges,
  isHeaderRequired,
  propertyName,
}: LeaseOverviewProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      {isHeaderRequired && (
        <Surface style={styles.headerRow} elevation={0}>
          <Surface style={styles.headerLeft} elevation={0}>
            <Ionicons
              name="receipt-outline"
              size={scale(18)}
              color="#2F61D5"
              style={{ margin: 0, marginRight: scale(4) }}
            />
            <Text style={styles.header}>Lease Overview</Text>
          </Surface>
          <Text style={styles.viewAll}>View All</Text>
        </Surface>
      )}

      <Card mode="elevated" style={styles.card}>
        <View style={styles.topRow}>
          <Image
            source={
              image
                ? { uri: image }
                : require("@/assets/images/dummy/image.png")
            }
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.propertyName}>{propertyName}</Text>
            <Text style={styles.address}>{address}</Text>
          </View>
        </View>

        <Card mode="outlined" style={styles.innerCard}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Landlord</Text>
            <Text style={styles.value}>{landlord}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Lease Term</Text>
            <Text style={styles.value}>{leaseTerm}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Lease Duration</Text>
            <Text style={styles.value}>{duration}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Rent Amount</Text>
            <Text style={styles.value}>{rent}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Late Payment Charges</Text>
            <Text style={styles.value}>{lateCharges}</Text>
          </View>
        </Card>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    paddingTop: scale(16),
    marginTop: scale(20),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  header: {
    fontSize: scale(15),
    fontWeight: "bold",
    color: "#2F61D5",
  },
  viewAll: {
    fontSize: scale(13),
    color: "#2F61D5",
  },
  card: {
    borderRadius: scale(12),
    overflow: "hidden",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: scale(16),
    paddingBottom: 0,
  },
  image: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(8),
    marginRight: scale(12),
  },
  propertyName: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#1A1A3C",
  },
  address: {
    fontSize: scale(12),
    color: "#666C8E",
    marginTop: scale(2),
  },
  innerCard: {
    margin: scale(16),
    borderRadius: scale(10),
    backgroundColor: "#F9F9FC",
    borderColor: "#E0E0E6",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: scale(10),
    paddingHorizontal: scale(12),
  },
  label: {
    fontSize: scale(12),
    color: "#A0A0B0",
  },
  value: {
    fontSize: scale(13),
    color: "#1A1A3C",
    fontWeight: "500",
    textAlign: "right",
    flexShrink: 1,
    marginLeft: scale(8),
  },
});
