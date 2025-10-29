import { getPaymentRentSummary } from "@/api/tenant/payment";
import RemindLaterDialog from "@/components/ui/RemindLaterDialog";
import { theme } from "@/styles/theme";
import {
  getStatusBackgroundColor,
  getStatusColor,
  mapApiStatusToPayStatus,
} from "@/utils/payment-utils";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Card, Surface, Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface PaymentRentSummaryData {
  connectionId: string;
  dueDate: string;
  lateCharges: number;
  leaseId: string;
  month: string;
  paymentTransactionId: string;
  propertyName: string;
  rentAmount: number;
  status: string;
  totalAmount: number;
  unitDescription: string;
}

export default function RentSummary() {
  const [isRemindDialogVisible, setIsRemindDialogVisible] = useState(false);
  const [summaryData, setSummaryData] = useState<PaymentRentSummaryData | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      let isCancelled = false;

      const fetchSummary = async () => {
        setLoading(true);
        try {
          const response = await getPaymentRentSummary();
          if (!isCancelled) {
            setSummaryData(response.data);
          }
        } catch (error) {
          if (!isCancelled) {
            console.error("Error fetching rent summary:", error);
            setSummaryData(null);
          }
        } finally {
          if (!isCancelled) {
            setLoading(false);
          }
        }
      };

      fetchSummary();
      return () => {
        isCancelled = true;
      };
    }, [])
  );

  const showDialog = () => setIsRemindDialogVisible(true);
  const hideDialog = () => setIsRemindDialogVisible(false);

  const saveRemindOptions = (selectedDate: Date, selectedTime: Date) => {
    console.log("Selected Date:", selectedDate);
    console.log("Selected Time:", selectedTime);
    console.log("Combined DateTime:", selectedTime);
    console.log("Formatted DateTime:", selectedTime.toLocaleString());
    hideDialog();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const renderActionButtons = () => {
    if (!summaryData) return null;

    const displayStatus = mapApiStatusToPayStatus(summaryData.status);

    if (displayStatus === "Paid") {
      return (
        <TouchableOpacity style={styles.transactionHistoryContainer}>
          <Pressable
            style={styles.transactionHistoryContent}
            onPress={() =>
              router.push({
                pathname: "/(authenticated)/tenant/transactionHistory",
              })
            }
          >
            <View style={styles.blueLine} />
            <Text style={styles.transactionHistoryText}>
              Transaction History
            </Text>
            <Ionicons
              name="chevron-forward"
              size={scale(18)}
              color={theme.colors.primary}
            />
          </Pressable>
        </TouchableOpacity>
      );
    }

    if (displayStatus === "Pending") {
      return (
        <Surface style={styles.buttonGroup} elevation={0}>
          <Button
            mode="outlined"
            style={[styles.button, styles.remindButton]}
            labelStyle={styles.remindButtonText}
            onPress={showDialog}
          >
            Remind later
          </Button>
          <Button
            mode="contained"
            buttonColor={theme.colors.primary}
            style={[styles.button, styles.payButton]}
            labelStyle={styles.payButtonText}
            onPress={() => {
              router.push({
                pathname: "/tenant/pay/[leaseId]",
                params: {
                  leaseId: summaryData.leaseId,
                  paymentId: summaryData.paymentTransactionId,
                },
              });
            }}
          >
            Pay Now
          </Button>
        </Surface>
      );
    }

    if (displayStatus === "Overdue") {
      return (
        <Surface style={styles.singleButtonContainer} elevation={0}>
          <Button
            mode="contained"
            buttonColor={theme.colors.primary}
            style={[styles.button, styles.payButton, styles.fullWidthButton]}
            labelStyle={styles.payButtonText}
            onPress={() => {
              router.push({
                pathname: "/tenant/pay/[leaseId]",
                params: {
                  leaseId: summaryData.leaseId,
                  paymentId: summaryData.paymentTransactionId,
                },
              });
            }}
          >
            Pay Now
          </Button>
        </Surface>
      );
    }

    return null;
  };

  return (
    <Surface style={styles.container} elevation={0}>
      {/* Header */}
      <Surface style={styles.headerRow} elevation={0}>
        <Surface style={styles.headerLeft} elevation={0}>
          <Ionicons
            name="wallet-outline"
            size={scale(16)}
            color={theme.colors.primary}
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

      {/* Card or Empty State */}
      {loading ? (
        <Card style={styles.card} mode="elevated">
          <Card.Content style={styles.cardContent}>
            <Text style={styles.loadingText}>Loading...</Text>
          </Card.Content>
        </Card>
      ) : summaryData ? (
        <Card style={styles.card} mode="elevated">
          <Card.Content style={styles.cardContent}>
            {/* Title + Status */}
            <Surface style={styles.cardHeader} elevation={0}>
              <Text style={styles.cardTitle}>{summaryData.propertyName}</Text>
              <Surface
                style={[
                  styles.statusPill,
                  {
                    backgroundColor: getStatusBackgroundColor(
                      mapApiStatusToPayStatus(summaryData.status)
                    ),
                  },
                ]}
                elevation={0}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: getStatusColor(
                        mapApiStatusToPayStatus(summaryData.status)
                      ),
                    },
                  ]}
                >
                  {mapApiStatusToPayStatus(summaryData.status)}
                </Text>
              </Surface>
            </Surface>

            {/* Unit Info */}
            <Text style={styles.unit}>{summaryData.unitDescription}</Text>

            {/* Amount + Due Date */}
            <Surface style={styles.amountDueBlock} elevation={0}>
              <Text style={styles.amount}>
                ${summaryData.totalAmount.toLocaleString()}/m
              </Text>
              <Text style={styles.dueDate}>
                Due: {formatDate(summaryData.dueDate)}
              </Text>
            </Surface>

            {/* Action Buttons */}
            {renderActionButtons()}
          </Card.Content>
        </Card>
      ) : (
        <Card style={styles.card} mode="elevated">
          <Card.Content style={styles.cardContent}>
            <View style={styles.emptyStateContainer}>
              <Ionicons
                name="home-outline"
                size={scale(30)}
                color={theme.colors.secondaryTextColor}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyStateTitle}>No Active Lease</Text>
              <Text style={styles.emptyStateText}>
                You don{`'`}t have any active rental payments at the moment.
              </Text>
            </View>
          </Card.Content>
        </Card>
      )}

      {summaryData && (
        <RemindLaterDialog
          isDialogVisible={isRemindDialogVisible}
          cancelDialog={hideDialog}
          saveDialog={saveRemindOptions}
          title={summaryData.propertyName}
          leaseId={summaryData.leaseId}
          dueDate={formatDate(summaryData.dueDate)}
        />
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: scale(24),
    backgroundColor: theme.colors.background,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(12),
    backgroundColor: theme.colors.background,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  header: {
    fontSize: scale(14),
    fontWeight: "700",
    color: theme.colors.primary,
  },
  viewAll: {
    fontSize: scale(12),
    color: theme.colors.primary,
    fontWeight: "500",
  },
  card: {
    borderRadius: scale(12),
    backgroundColor: theme.colors.surface,
    elevation: 2,
  },
  cardContent: {
    padding: scale(16),
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(6),
    backgroundColor: theme.colors.surface,
  },
  cardTitle: {
    fontSize: scale(15),
    fontWeight: "600",
    color: theme.colors.onSurface,
    flex: 1,
    marginRight: scale(10),
  },
  statusPill: {
    paddingHorizontal: scale(8),
    paddingVertical: scale(3),
    borderRadius: scale(10),
    minWidth: scale(55),
    alignItems: "center",
  },
  statusText: {
    fontSize: scale(10),
    fontWeight: "600",
    textAlign: "center",
  },
  unit: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    marginBottom: scale(12),
  },
  amountDueBlock: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(14),
    backgroundColor: theme.colors.surface,
  },
  amount: {
    fontSize: scale(22),
    fontWeight: "700",
    color: theme.colors.onSurface,
  },
  dueDate: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: scale(10),
    backgroundColor: theme.colors.surface,
  },
  singleButtonContainer: {
    backgroundColor: theme.colors.surface,
  },
  button: {
    flex: 1,
    borderRadius: scale(8),
  },
  fullWidthButton: {
    flex: undefined,
  },
  remindButton: {
    backgroundColor: theme.colors.secondaryBackground,
    borderColor: "#E0E0E0",
  },
  remindButtonText: {
    color: theme.colors.primaryTextColor,
    fontSize: scale(12),
    fontWeight: "500",
  },
  payButton: {
    backgroundColor: theme.colors.primary,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: scale(12),
    fontWeight: "600",
  },
  transactionHistoryContainer: {
    backgroundColor: theme.colors.surface,
  },
  transactionHistoryContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(10),
    paddingHorizontal: scale(10),
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: scale(8),
  },
  blueLine: {
    width: scale(3),
    height: scale(18),
    backgroundColor: theme.colors.primary,
    borderRadius: scale(2),
    marginRight: scale(10),
  },
  transactionHistoryText: {
    flex: 1,
    fontSize: scale(13),
    color: theme.colors.primaryTextColor,
    fontWeight: "500",
  },
  emptyStateContainer: {
    alignItems: "center",
    paddingVertical: scale(16),
  },
  emptyIcon: {
    marginBottom: scale(10),
  },
  emptyStateTitle: {
    fontSize: scale(15),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: scale(6),
  },
  emptyStateText: {
    fontSize: scale(12),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    lineHeight: scale(16),
  },
  loadingText: {
    fontSize: scale(13),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    paddingVertical: scale(16),
  },
});
