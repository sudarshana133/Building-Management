import { getPublishableKey } from "@/api/tenant/payment";
import { StripeProvider } from "@stripe/stripe-react-native";
import { Slot } from "expo-router";
import { useEffect, useState } from "react";

const PaymentLayout = () => {
  const [publishableKey, setPublishableKey] = useState("");

  const fetchPublishableKey = async () => {
    try {
      const response = await getPublishableKey();
      setPublishableKey(response.publishableKey);
    } catch {
      setPublishableKey("");
    }
  };

  useEffect(() => {
    fetchPublishableKey();
  }, []);

  return (
    <StripeProvider publishableKey={publishableKey}>
      <Slot />
    </StripeProvider>
  );
};

export default PaymentLayout;
