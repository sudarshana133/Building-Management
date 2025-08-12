import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, TouchableRipple } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface DueDateProps {
  amount: string;
  dueDate: string;
}

export default function DueDateCard({ amount, dueDate }: DueDateProps) {
  return (
    <Card
      style={styles.card}
      mode="elevated"
      onPress={() => {
        router.push("/(authenticated)/tenant/rent");
      }}
    >
      <View style={styles.cardContent}>
        <Text style={styles.title}>Sunset Apartments</Text>
        <Text style={styles.amount}>${amount}</Text>
        <Text style={styles.due}>
          <Text style={styles.dueLabel}>Due Date :</Text> {dueDate}
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <TouchableRipple
            onPress={() => {}}
            rippleColor="rgba(255, 255, 255, 0.3)"
            style={{ flex: 1 }}
          >
            <View style={styles.button}>
              <Text style={styles.buttonText}>Pay Now</Text>
            </View>
          </TouchableRipple>
        </View>

        <View style={styles.divider} />

        <View style={styles.buttonWrapper}>
          <TouchableRipple
            onPress={() => {}}
            rippleColor="rgba(255, 255, 255, 0.3)"
            style={{ flex: 1 }}
          >
            <View style={styles.button}>
              <Text style={styles.buttonText}>Remind Later</Text>
            </View>
          </TouchableRipple>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: scale(12),
    marginHorizontal: scale(16),
    marginVertical: scale(20),
    overflow: "hidden",
  },
  cardContent: {
    backgroundColor: "white",
    padding: scale(16),
  },
  title: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#1A1A3C",
    marginBottom: scale(6),
  },
  amount: {
    fontSize: scale(24),
    fontWeight: "bold",
    color: "#2F61D5",
    marginBottom: scale(6),
  },
  due: {
    fontSize: scale(12),
    color: "#666C8E",
  },
  dueLabel: {
    color: "#B0B0C3",
  },
  buttonRow: {
    flexDirection: "row",
    backgroundColor: "#2F61D5",
    height: scale(48),
    alignItems: "center",
  },
  buttonWrapper: {
    flex: 1,
  },
  button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: scale(13),
  },
  divider: {
    width: 1,
    backgroundColor: "white",
    height: "60%",
  },
});
