import { theme } from "@/styles/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button, Card, useTheme } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export type PayStatus = "Paid" | "Pending" | "Overdue";

interface RentCardProps {
  propertyName: string;
  unitId: string;
  status: PayStatus;
  amount: number;
  dueDate: Date;
}

const RentCard = ({
  propertyName,
  unitId,
  status,
  amount,
  dueDate,
}: RentCardProps) => {
  const theme = useTheme();

  const getStatusColor = () => {
    switch (status) {
      case "Paid":
        return "#4CAF50";
      case "Pending":
        return "#9C27B0";
      case "Overdue":
        return "#F44336";
      default:
        return "#757575";
    }
  };

  const getStatusBackgroundColor = () => {
    switch (status) {
      case "Paid":
        return "#E8F5E8";
      case "Pending":
        return "#F3E5F5";
      case "Overdue":
        return "#FFEBEE";
      default:
        return "#F5F5F5";
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const renderActionButtons = () => {
    if (status === "Paid") {
      return (
        <TouchableOpacity style={styles.transactionHistoryContainer}>
          <View style={styles.transactionHistoryContent}>
            <View style={styles.blueLine} />
            <Text style={styles.transactionHistoryText}>
              Transaction History
            </Text>
            <MaterialIcons
              name="chevron-right"
              size={scale(24)}
              color={theme.colors.primary}
            />
          </View>
        </TouchableOpacity>
      );
    }

    if (status === "Pending") {
      return (
        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            style={[styles.button, styles.remindButton]}
            labelStyle={styles.remindButtonText}
            onPress={() => {}}
          >
            Remind later
          </Button>
          <Button
            mode="contained"
            style={[styles.button, styles.payButton]}
            labelStyle={styles.payButtonText}
            onPress={() => {
              // high risk: for now the lease id is hardcoded
              router.push({
                pathname: "/tenant/pay/[leaseId]",
                params: { leaseId: "ab569d9d-7786-466e-af89-e09097af47f5" },
              });
            }}
          >
            Pay Now
          </Button>
        </View>
      );
    }

    if (status === "Overdue") {
      return (
        <View style={styles.singleButtonContainer}>
          <Button
            mode="contained"
            contentStyle={[
              styles.button,
              styles.payButton,
              styles.fullWidthButton,
            ]}
            labelStyle={styles.payButtonText}
            onPress={() => {
              // high risk: for now the lease id is hardcoded
              router.push({
                pathname: "/tenant/pay/[leaseId]",
                params: { leaseId: "ab569d9d-7786-466e-af89-e09097af47f5" },
              });
            }}
          >
            Pay Now
          </Button>
        </View>
      );
    }

    return null;
  };

  return (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.propertyName}>{propertyName}</Text>
            <Text style={styles.unitId}>{unitId}</Text>
          </View>
          <View
            style={[
              styles.statusChip,
              { backgroundColor: getStatusBackgroundColor() },
            ]}
          >
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {status}
            </Text>
          </View>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.amount}>${amount.toLocaleString()}/m</Text>
          <Text style={styles.dueDate}>Due: {formatDate(dueDate)}</Text>
        </View>

        {renderActionButtons()}
      </Card.Content>
    </Card>
  );
};

export default RentCard;

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(16),
    marginVertical: verticalScale(8),
    backgroundColor: "white",
    borderRadius: scale(12),
    elevation: 2,
    marginBottom: scale(20),
  },
  cardContent: {
    padding: scale(20),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: verticalScale(12),
  },
  headerLeft: {
    flex: 1,
  },
  propertyName: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#333",
    marginBottom: verticalScale(4),
  },
  unitId: {
    fontSize: moderateScale(14),
    color: "#666",
  },
  statusChip: {
    height: verticalScale(28),
    borderRadius: scale(14),
    paddingHorizontal: scale(12),
    justifyContent: "center",
    alignItems: "center",
    minWidth: scale(60),
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    textAlign: "center",
  },
  amountContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  amount: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#333",
  },
  dueDate: {
    fontSize: moderateScale(14),
    color: "#666",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: scale(12),
    marginTop: verticalScale(8),
  },
  singleButtonContainer: {
    marginTop: verticalScale(8),
  },
  button: {
    flex: 1,
    borderRadius: scale(8),
    justifyContent: "center",
  },
  fullWidthButton: {
    flex: undefined,
  },
  remindButton: {
    backgroundColor: "#F5F5F5",
    borderColor: "#E0E0E0",
  },
  remindButtonText: {
    color: "#666",
    fontSize: moderateScale(14),
    fontWeight: "500",
  },
  payButton: {
    backgroundColor: theme.colors.primary,
  },
  payButtonText: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  transactionHistoryContainer: {
    marginTop: verticalScale(8),
  },
  transactionHistoryContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    backgroundColor: "#F9FAFE",
  },
  blueLine: {
    width: scale(4),
    height: verticalScale(20),
    backgroundColor: theme.colors.primary,
    borderRadius: scale(2),
    marginRight: scale(12),
  },
  transactionHistoryText: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#666",
    fontWeight: "500",
  },
});
