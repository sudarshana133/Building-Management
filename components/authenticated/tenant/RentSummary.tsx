import RemindLaterDialog from "@/components/ui/RemindLaterDialog";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Button, Card, Surface, Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface RentSummaryProps {
  status: string;
  title: string;
  leaseId: string;
  unit: string;
  amount: string;
  dueDate: string;
}

export default function RentSummary({
  status,
  title,
  leaseId,
  unit,
  amount,
  dueDate,
}: RentSummaryProps) {
  const [isRemindDialogVisible, setIsRemindDialogVisible] = useState(false);

  const showDialog = () => setIsRemindDialogVisible(true);
  const hideDialog = () => setIsRemindDialogVisible(false);

  const saveRemindOptions = (selectedDate: Date, selectedTime: Date) => {
    // Console log the selected values
    console.log("Selected Date:", selectedDate);
    console.log("Selected Time:", selectedTime);
    console.log("Combined DateTime:", selectedTime);
    console.log("Formatted DateTime:", selectedTime.toLocaleString());

    hideDialog();
  };

  return (
    <Surface style={styles.container} elevation={0}>
      {/* Header */}
      <Surface style={styles.headerRow} elevation={0}>
        <Surface style={styles.headerLeft} elevation={0}>
          <Ionicons
            name="wallet-outline"
            size={scale(18)}
            color="#2F61D5"
            style={{ margin: 0, marginRight: scale(4) }}
          />
          <Text style={styles.header}>Rent Summary</Text>
        </Surface>
        <TouchableOpacity
          onPress={() => {
            router.push("/(authenticated)/tenant/rent");
          }}
        >
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </Surface>

      {/* Card */}
      <Card style={styles.card} mode="elevated">
        <Card.Content style={{ paddingBottom: scale(12) }}>
          {/* Title + Status */}
          <Surface style={styles.cardHeader} elevation={0}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Surface style={styles.statusPill} elevation={0}>
              <Text style={styles.statusText}>{status}</Text>
            </Surface>
          </Surface>

          {/* Lease Info */}
          <Text style={styles.unit}>
            To {leaseId} • Unit {unit}
          </Text>

          {/* Amount + Due Date */}
          <Surface style={styles.amountDueBlock} elevation={0}>
            <Text style={styles.amount}>${amount}/m</Text>
            <Text style={styles.dueDate}>Due: {dueDate}</Text>
          </Surface>

          {/* Buttons */}
          <Surface style={styles.buttonGroup} elevation={0}>
            <Button
              mode="elevated"
              style={styles.button}
              labelStyle={styles.tonalText}
              onPress={() => showDialog()}
            >
              Remind later
            </Button>
            <Button
              mode="contained"
              buttonColor="#2F61D5"
              style={styles.button}
              labelStyle={styles.payText}
              onPress={() => {}}
            >
              Pay Now
            </Button>
          </Surface>
        </Card.Content>
      </Card>

      <RemindLaterDialog
        isDialogVisible={isRemindDialogVisible}
        cancelDialog={hideDialog}
        saveDialog={saveRemindOptions}
        title={title}
        leaseId={leaseId}
        dueDate={dueDate}
      />
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: scale(30),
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(4),
  },
  cardTitle: {
    fontSize: scale(15),
    fontWeight: "600",
    color: "#1A1A3C",
  },
  statusPill: {
    backgroundColor: "#EEE6FD",
    paddingHorizontal: scale(8),
    paddingVertical: scale(2),
    borderRadius: scale(8),
  },
  statusText: {
    fontSize: scale(11),
    color: "#8F67FF",
    fontWeight: "600",
  },
  unit: {
    fontSize: scale(12),
    color: "#666C8E",
    marginTop: scale(2),
  },
  amountDueBlock: {
    marginTop: scale(14),
    marginBottom: scale(12),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amount: {
    fontSize: scale(22),
    fontWeight: "bold",
    color: "#1A1A3C",
  },
  dueDate: {
    fontSize: scale(12),
    color: "#999",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: scale(12),
  },
  button: {
    flex: 1,
    borderRadius: scale(10),
  },
  tonalText: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#1A1A3C",
  },
  payText: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#fff",
  },
});
