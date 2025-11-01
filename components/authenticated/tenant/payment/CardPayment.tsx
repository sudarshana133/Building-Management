import { createPaymentIntent } from "@/api/tenant/payment";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { useStripe } from "@stripe/stripe-react-native";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button } from "react-native-paper";
import { moderateScale, verticalScale } from "react-native-size-matters";

type CardPaymentProps = {
  leaseId: string;
  tenantId: string;
  tenantName?: string;
  tenantEmail?: string;
  tenantPhone?: string;
  description?: string;
  paymentId: string;
};

const CardPayment = ({
  leaseId,
  tenantId,
  tenantName,
  tenantEmail,
  tenantPhone,
  description,
  paymentId,
}: CardPaymentProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "completed" | "failed"
  >("idle");

  const onContinue = async () => {
    try {
      setIsLoading(true);
      const res = await createPaymentIntent({
        leaseId,
        tenantId,
        tenantName,
        tenantEmail,
        tenantPhone,
        description,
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
      else
        ToastHelper.error({
          title: "Stripe Error",
          message: error.message,
        });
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
        title: "Payment Successful",
        message: "Thank you for your payment!",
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
          disabled={paymentStatus === "processing"}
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
          Pay Now
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: verticalScale(20),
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

export default CardPayment;
