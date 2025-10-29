import { getTenantLeases } from "@/api/tenant/leases";
import { getPaymentSummary } from "@/api/tenant/payment";
import { PaymentSummaryData } from "@/api/tenant/payment-types";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

export default function PaymentSummaryCard() {
  const [paymentSummary, setPaymentSummary] =
    useState<PaymentSummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      let isCancelled = false;

      const fetchPaymentSummary = async () => {
        setLoading(true);
        try {
          const leases = await getTenantLeases();
          const leaseConnectionId = leases.data?.[0]?.connectionId;
          if (!leaseConnectionId) {
            if (!isCancelled) setPaymentSummary(null);
            return;
          }
          const response = await getPaymentSummary(leaseConnectionId);
          if (!isCancelled) setPaymentSummary(response.data);
        } catch {
          if (!isCancelled) setPaymentSummary(null);
        } finally {
          if (!isCancelled) setLoading(false);
        }
      };

      fetchPaymentSummary();
      return () => {
        isCancelled = true;
      };
    }, [])
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Payment Summary</Text>
        <Card style={styles.card} mode="elevated">
          <View style={styles.cardContent}>
            <Text style={styles.loadingText}>Loading payment summary...</Text>
          </View>
        </Card>
      </View>
    );
  }

  if (!paymentSummary) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Payment Summary</Text>
        <Card style={styles.card} mode="elevated">
          <View style={styles.cardContent}>
            <View style={styles.emptyStateContainer}>
              <Ionicons
                name="calendar-outline"
                size={scale(32)}
                color={theme.colors.secondaryTextColor}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyStateTitle}>No Payment Summary</Text>
              <Text style={styles.emptyStateText}>
                Your payment information will appear here once available.
              </Text>
            </View>
          </View>
        </Card>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Payment Summary</Text>
      <Card style={styles.card} mode="elevated">
        <View style={styles.cardContent}>
          <Text style={styles.title}>{paymentSummary.propertyName}</Text>
          <Text style={styles.amount}>
            ${paymentSummary.totalPending.toLocaleString()}
          </Text>
          <Text style={styles.due}>
            <Text style={styles.dueLabel}>Due Date:</Text>{" "}
            {formatDate(paymentSummary.nextDueDate)}
          </Text>
          {(paymentSummary.overduePaymentsCount > 0 ||
            paymentSummary.upcomingPaymentsCount > 0) && (
            <View style={styles.paymentStatusContainer}>
              {paymentSummary.overduePaymentsCount > 0 && (
                <View style={styles.statusBadge}>
                  <Ionicons
                    name="alert-circle"
                    size={scale(12)}
                    color={theme.colors.error}
                  />
                  <Text style={styles.overdueText}>
                    {paymentSummary.overduePaymentsCount} Overdue
                  </Text>
                </View>
              )}
              {paymentSummary.upcomingPaymentsCount > 0 && (
                <View style={styles.statusBadge}>
                  <Ionicons
                    name="time-outline"
                    size={scale(12)}
                    color={theme.colors.info}
                  />
                  <Text style={styles.upcomingText}>
                    {paymentSummary.upcomingPaymentsCount} Upcoming
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: verticalScale(20),
  },
  header: {
    fontSize: scale(16),
    fontWeight: "bold",
    color: theme.colors.primary,
    marginLeft: scale(18),
  },
  card: {
    borderRadius: scale(12),
    marginHorizontal: scale(16),
    marginVertical: scale(7),
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
    elevation: 2,
  },
  cardContent: {
    backgroundColor: theme.colors.surface,
    padding: scale(16),
    paddingBottom: scale(12),
  },
  title: {
    fontSize: scale(13),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: scale(6),
  },
  amount: {
    fontSize: scale(22),
    fontWeight: "700",
    color: theme.colors.primary,
    marginBottom: scale(4),
  },
  due: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    marginBottom: scale(10),
  },
  dueLabel: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  },
  paymentStatusContainer: {
    flexDirection: "row",
    gap: scale(8),
    flexWrap: "wrap",
    marginTop: scale(2),
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    paddingHorizontal: scale(7),
    paddingVertical: scale(3),
    borderRadius: scale(6),
    backgroundColor: theme.colors.secondaryBackground,
  },
  overdueText: {
    fontSize: scale(10),
    fontWeight: "600",
    color: theme.colors.error,
  },
  upcomingText: {
    fontSize: scale(10),
    fontWeight: "600",
    color: theme.colors.info,
  },
  emptyStateContainer: {
    alignItems: "center",
    paddingVertical: scale(18),
  },
  emptyIcon: {
    marginBottom: scale(9),
  },
  emptyStateTitle: {
    fontSize: scale(12),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: scale(4),
  },
  emptyStateText: {
    fontSize: scale(10),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    lineHeight: scale(12),
  },
  loadingText: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    paddingVertical: scale(14),
  },
});
