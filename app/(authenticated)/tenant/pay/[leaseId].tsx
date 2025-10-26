import { getPaymentDetailsFromLeaseId } from "@/api/tenant/leases";
import { PaymentDetailsData } from "@/api/tenant/types";
import ACHBankTransfer from "@/components/authenticated/tenant/payment/ACHBankTransfer";
import CardPayment from "@/components/authenticated/tenant/payment/CardPayment";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Card } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const PaymentScreen = () => {
  const { leaseId, paymentId } = useLocalSearchParams<{
    leaseId: string;
    paymentId: string;
  }>();
  const [leaseDetails, setLeaseDetails] = useState<PaymentDetailsData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState<"CARD" | "BANK">("CARD");

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const res = await getPaymentDetailsFromLeaseId(leaseId);
        setLeaseDetails(res.data);
      } catch {
        setLeaseDetails(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [leaseId]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!leaseId || !leaseDetails) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No Lease found</Text>
      </View>
    );
  }

  const renderPaymentItem = (label: string, value: string, isTotal = false) => (
    <View style={styles.paymentRow}>
      <Text style={[styles.paymentLabel, isTotal && styles.totalLabel]}>
        {label}
      </Text>
      <Text style={[styles.paymentValue, isTotal && styles.totalValue]}>
        {value}
      </Text>
    </View>
  );

  const renderPaymentOption = (
    iconName: keyof typeof Ionicons.glyphMap,
    title: string,
    optionType: "CARD" | "BANK"
  ) => {
    const isSelected = selectedOption === optionType;
    return (
      <Pressable
        style={({ pressed }) => [
          styles.paymentOption,
          isSelected && styles.paymentOptionSelected,
          pressed && styles.paymentOptionPressed,
        ]}
        onPress={() => setSelectedOption(optionType)}
      >
        <View style={styles.paymentOptionContent}>
          <View style={styles.paymentOptionLeft}>
            <View
              style={[
                styles.iconContainer,
                isSelected && styles.iconContainerSelected,
              ]}
            >
              <Ionicons
                name={iconName}
                size={24}
                color={
                  isSelected
                    ? theme.colors.primary
                    : theme.colors.secondaryTextColor
                }
              />
            </View>
            <Text
              style={[
                styles.paymentOptionTitle,
                isSelected && styles.paymentOptionTitleSelected,
              ]}
            >
              {title}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={
              isSelected
                ? theme.colors.primary
                : theme.colors.secondaryTextColor
            }
          />
        </View>
      </Pressable>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card style={styles.paymentCard}>
        <Card.Content style={styles.cardContent}>
          {renderPaymentItem("Lease ID", leaseDetails.leaseId)}
          {renderPaymentItem("Pay For", leaseDetails.propertyName)}
          <View style={styles.separator} />
          {renderPaymentItem(
            "Rent Amount",
            `$${leaseDetails.rentAmount.toLocaleString()}`
          )}
          {renderPaymentItem(
            "Late Payment Charges",
            `$${leaseDetails.latePaymentCharges}`
          )}
          <View style={styles.totalSeparator} />
          {renderPaymentItem(
            "Total Payable Amount",
            `$${leaseDetails.totalPayableAmount.toLocaleString()}`,
            true
          )}
        </Card.Content>
      </Card>

      {/* Only show if CARD is selected */}
      {selectedOption === "CARD" && (
        <View style={styles.cardWarning}>
          <Ionicons
            name="information-circle"
            size={16}
            color="#B98117"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.cardWarningText}>
            If you pay by card, an additional processing fee of{" "}
            <Text style={{ fontWeight: "bold" }}>2.9% + $0.30</Text> will apply.
          </Text>
        </View>
      )}

      <View style={styles.paymentMethods}>
        {renderPaymentOption("card", "Credit/Debit Card", "CARD")}
        {renderPaymentOption("business", "Bank (ACH)", "BANK")}
      </View>

      <View
        style={{ marginHorizontal: scale(16), marginBottom: verticalScale(30) }}
      >
        {selectedOption === "CARD" && (
          <CardPayment
            leaseId={leaseDetails.connectionId}
            tenantId={leaseDetails.tenantId}
            tenantName={leaseDetails.tenantName}
            tenantEmail={leaseDetails.tenantEmail}
            tenantPhone={leaseDetails.tenantPhone}
            description={`Rent for ${leaseDetails.propertyName} - ${leaseDetails.leaseId}`}
            paymentId={paymentId}
          />
        )}
        {selectedOption === "BANK" && (
          <ACHBankTransfer
            amount={leaseDetails.totalPayableAmount}
            leaseId={leaseDetails.connectionId}
            tenantId={leaseDetails.tenantId}
            tenantName={leaseDetails.tenantName}
            tenantEmail={leaseDetails.tenantEmail}
            tenantPhone={leaseDetails.tenantPhone}
            paymentId={paymentId}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    marginTop: verticalScale(10),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    padding: scale(20),
  },
  errorText: {
    fontSize: moderateScale(14),
    color: theme.colors.error,
    textAlign: "center",
  },
  paymentCard: {
    marginHorizontal: scale(16),
    marginBottom: verticalScale(20),
    backgroundColor: theme.colors.surface,
    elevation: 0,
    shadowOffset: { width: 0, height: verticalScale(1) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(4),
  },
  cardContent: {
    padding: scale(20),
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  paymentLabel: {
    fontSize: moderateScale(14),
    color: theme.colors.secondaryTextColor,
    flex: 1,
  },
  paymentValue: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: theme.colors.onSurface,
    textAlign: "right",
  },
  totalLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: theme.colors.primaryTextColor,
  },
  totalValue: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: theme.colors.primaryTextColor,
  },
  separator: {
    height: verticalScale(1),
    backgroundColor: theme.colors.secondaryBackground,
    marginVertical: verticalScale(8),
    marginBottom: verticalScale(16),
  },
  totalSeparator: {
    height: verticalScale(1),
    backgroundColor: theme.colors.primary,
    marginVertical: verticalScale(8),
    marginBottom: verticalScale(16),
    opacity: 0.3,
  },
  paymentMethods: {
    marginHorizontal: scale(16),
    marginBottom: verticalScale(20),
  },
  paymentOption: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(10),
    shadowOffset: { width: 0, height: verticalScale(1) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(2),
    elevation: 1,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  paymentOptionSelected: {
    backgroundColor: theme.colors.infoBackground,
    borderColor: theme.colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 2,
  },
  paymentOptionPressed: {
    opacity: 0.7,
  },
  paymentOptionContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: scale(16),
  },
  paymentOptionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: theme.colors.secondaryBackground,
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  iconContainerSelected: {
    backgroundColor: theme.colors.accentBackground,
  },
  paymentOptionTitle: {
    fontSize: moderateScale(15),
    fontWeight: "500",
    color: theme.colors.primaryTextColor,
  },
  paymentOptionTitleSelected: {
    fontWeight: "600",
    color: theme.colors.primary,
  },
  cardWarning: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8ED",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FFE066",
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginHorizontal: scale(16),
    marginBottom: verticalScale(10),
  },
  cardWarningText: {
    color: "#B98117",
    fontSize: 14,
    flex: 1,
    fontWeight: "500",
  },
});
