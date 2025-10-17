import { createPaymentIntent } from "@/api/tenant/payment";
import ToastHelper from "@/components/ui/Toast";
import { useStripe } from "@stripe/stripe-react-native";
import { useState } from "react";
import { View } from "react-native";
import { Button } from "react-native-paper";

type CardPaymentProps = {
  leaseId: string;
  tenantId: string;
  tenantName?: string;
  tenantEmail?: string;
  tenantPhone?: string;
  description?: string;
};

const CardPayment = ({
  leaseId,
  tenantId,
  tenantName,
  tenantEmail,
  tenantPhone,
  description,
}: CardPaymentProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // You do NOT need amount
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
      });
      if (!res.clientSecret)
        throw new Error(res.errorMessage || "No client secret");
      const { error } = await initPaymentSheet({
        merchantDisplayName: "Urbanease",
        paymentIntentClientSecret: res.clientSecret,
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
    const { error } = await presentPaymentSheet();
    if (error) {
      ToastHelper.error({
        title: "Payment Failed",
        message: error.message,
      });
    } else {
      ToastHelper.success({
        title: "Payment Successful",
        message: "Thank you for your payment!",
      });
    }
  };

  return (
    <View style={{ padding: 20 }}>
      {!isReady ? (
        <Button mode="contained" loading={isLoading} onPress={onContinue}>
          Continue
        </Button>
      ) : (
        <Button mode="contained" onPress={handlePayment}>
          Pay Now
        </Button>
      )}
    </View>
  );
};

export default CardPayment;
