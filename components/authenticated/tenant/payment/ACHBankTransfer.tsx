import { createACHPaymentIntent } from "@/api/tenant/payment";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { useStripe } from "@stripe/stripe-react-native";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

type ACHBankTransferProps = {
  amount: number;
  leaseId: string;
  tenantId: string;
  tenantName?: string;
  tenantEmail?: string;
  tenantPhone?: string;
  description?: string;
  paymentId: string;
};

const ACHBankTransfer = ({
  amount,
  leaseId,
  tenantId,
  tenantName,
  tenantEmail,
  tenantPhone,
  description,
  paymentId,
}: ACHBankTransferProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [name, setName] = useState(tenantName || "");
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "completed" | "failed"
  >("idle");

  const onContinue = async () => {
    try {
      setIsLoading(true);
      const res = await createACHPaymentIntent({
        currency: "usd",
        leaseId,
        tenantId,
        tenantName: name,
        tenantEmail,
        tenantPhone,
        description: description || `ACH Rent for lease ${leaseId}`,
        paymentId,
      });

      const customAppearance = {
        shapes: {
          borderRadius: 12,
          borderWidth: 1,
          shadow: {
            color: theme.colors.primary,
            opacity: 0.1,
            offset: {
              x: 0,
              y: 2,
            },
            blurRadius: 4,
          },
        },
        primaryButton: {
          shapes: {
            borderRadius: 12,
          },
          colors: {
            background: theme.colors.primary,
            text: "#FFFFFF",
          },
        },
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.surface,
          componentBackground: theme.colors.surface,
          componentBorder: theme.colors.secondaryBackground,
          componentDivider: theme.colors.secondaryBackground,
          primaryText: theme.colors.primaryTextColor,
          secondaryText: theme.colors.secondaryTextColor,
          componentText: theme.colors.primaryTextColor,
          placeholderText: theme.colors.secondaryTextColor,
          icon: theme.colors.primary,
          error: theme.colors.error,
        },
      };

      if (!res.clientSecret)
        throw new Error(res.errorMessage || "No client secret");
      const { error } = await initPaymentSheet({
        merchantDisplayName: "Urbanease",
        paymentIntentClientSecret: res.clientSecret,
        appearance: customAppearance,
      });
      if (!error) setIsReady(true);
      else {
        console.log(error.message);
        ToastHelper.error({
          title: "Stripe Error",
          message: error.message,
        });
      }
    } catch (err: any) {
      ToastHelper.error({
        title: "Payment Init Error",
        message: err.message,
      });
      setIsReady(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    setPaymentStatus("processing");
    const { error } = await presentPaymentSheet();
    if (error) {
      setPaymentStatus("failed");
      setIsReady(false);
      ToastHelper.error({
        title: "Payment Failed",
        message: error.message,
      });
    } else {
      setPaymentStatus("completed");
      ToastHelper.success({
        title: "Bank Payment Started",
        message:
          "Please check your bank for verification and watch payment status.",
      });
      router.back();
    }
  };

  const resetPayment = () => {
    setIsReady(false);
    setPaymentStatus("idle");
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Account Holder Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Jane Doe"
          placeholderTextColor={theme.colors.secondaryTextColor}
          style={styles.textInput}
          editable={paymentStatus !== "completed"}
        />
      </View>

      {paymentStatus === "completed" ? (
        <Button
          mode="outlined"
          onPress={resetPayment}
          style={styles.resetButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.resetButtonLabel}
        >
          Make Another Payment
        </Button>
      ) : !isReady ? (
        <Button
          mode="contained"
          loading={isLoading}
          onPress={onContinue}
          disabled={!name || paymentStatus === "processing"}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          buttonColor={theme.colors.primary}
        >
          Continue
        </Button>
      ) : (
        <Button
          mode="contained"
          onPress={handlePayment}
          loading={paymentStatus === "processing"}
          disabled={paymentStatus === "processing"}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          buttonColor={theme.colors.primary}
        >
          Pay from Bank (${amount.toFixed(2)})
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: verticalScale(5),
  },
  inputGroup: {
    marginBottom: verticalScale(24),
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: theme.colors.primaryTextColor,
    marginBottom: verticalScale(8),
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: theme.colors.secondaryBackground,
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    fontSize: moderateScale(14),
    color: theme.colors.primaryTextColor,
    fontWeight: "500",
  },
  button: {
    borderRadius: moderateScale(12),
    elevation: 0,
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
  },
  resetButton: {
    borderRadius: moderateScale(12),
    borderColor: theme.colors.primary,
    elevation: 0,
  },
  buttonContent: {
    paddingVertical: verticalScale(6),
  },
  buttonLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  resetButtonLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: theme.colors.primary,
  },
});

export default ACHBankTransfer;
