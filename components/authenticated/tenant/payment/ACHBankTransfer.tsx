import { createACHPaymentIntent } from "@/api/tenant/payment"; // you'll need to implement this API like createPaymentIntent
import { useStripe } from "@stripe/stripe-react-native";
import { useState } from "react";
import { Alert, Text, TextInput, View } from "react-native";
import { Button } from "react-native-paper";

// Fill in required props!
type ACHBankTransferProps = {
  amount: number;
  leaseId: string;
  tenantId: string;
  tenantName?: string;
  tenantEmail?: string;
  tenantPhone?: string;
  description?: string;
};

const ACHBankTransfer = ({
  amount,
  leaseId,
  tenantId,
  tenantName,
  tenantEmail,
  tenantPhone,
  description,
}: ACHBankTransferProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [name, setName] = useState(tenantName || "");
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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
      });
      if (!res.clientSecret)
        throw new Error(res.errorMessage || "No client secret");
      const { error } = await initPaymentSheet({
        merchantDisplayName: "Urbanease",
        paymentIntentClientSecret: res.clientSecret,
      });
      if (!error) setIsReady(true);
      else Alert.alert("Stripe error", error.message);
    } catch (err: any) {
      Alert.alert("Payment Init Error", err.message);
      setIsReady(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    const { error } = await presentPaymentSheet();
    if (error) {
      Alert.alert("Payment failed", error.message);
    } else {
      Alert.alert(
        "Bank Payment started",
        "Please check your bank for verification and watch payment status."
      );
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Account Holder Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Full Name"
        style={{
          borderColor: "#AAA",
          borderWidth: 1,
          marginVertical: 8,
          padding: 8,
          borderRadius: 6,
        }}
      />
      {!isReady ? (
        <Button
          mode="contained"
          loading={isLoading}
          onPress={onContinue}
          disabled={!name}
        >
          Continue
        </Button>
      ) : (
        <Button mode="contained" onPress={handlePayment}>
          Pay from Bank (${amount.toFixed(2)})
        </Button>
      )}
    </View>
  );
};

export default ACHBankTransfer;
