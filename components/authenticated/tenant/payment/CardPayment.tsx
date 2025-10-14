import { createPaymentIntent } from "@/api/tenant/payment";
import {
  IntentCreationCallbackParams,
  PaymentMethod,
  useStripe,
} from "@stripe/stripe-react-native";
import { useState } from "react";
import { Alert, View } from "react-native";
import { Button } from "react-native-paper";
const CardPayment = () => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isReady, setIsReady] = useState(false);

  const initializePaymentSheet = async (amount: number, currency = "USD") => {
    const { error } = await initPaymentSheet({
      merchantDisplayName: "Urbanease",
      intentConfiguration: {
        mode: {
          amount: amount * 100,
          currencyCode: currency,
        },
        confirmHandler: confirmHandler,
      },
    });
    if (!error) {
      setIsReady(true);
    }
  };

  const confirmHandler = async (
    paymentMethod: PaymentMethod.Result,
    shouldSavePaymentMethod: boolean,
    intentCreationCallback: (params: IntentCreationCallbackParams) => void
  ) => {
    try {
      // TODO: fix this amount to be dynamic
      const response = await createPaymentIntent(
        100,
        paymentMethod.id,
        shouldSavePaymentMethod
      );
      const { clientSecret, error } = response;
      if (clientSecret) {
        intentCreationCallback({ clientSecret });
      } else {
        intentCreationCallback({ error });
      }
    } catch (error) {
      intentCreationCallback({
        error: { message: error.message, code: "Failed" },
      });
    }
  };

  const handlePayment = async () => {
    const { error } = await presentPaymentSheet();
    if (error) {
      Alert.alert("Payment failed", error.message);
    } else {
      Alert.alert("Payment successful", "Thank you for you payment");
    }
  };
  return (
    <View style={{ padding: 20 }}>
      <Button onPress={() => initializePaymentSheet(50)}>
        Initialize Payment
      </Button>
      {isReady && <Button onPress={handlePayment}>Pay Now</Button>}
    </View>
  );
};
export default CardPayment;
