import { getPublishableKey } from "@/api/tenant/payment";
import { theme } from "@/styles/theme";
import { StripeProvider } from "@stripe/stripe-react-native";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
const TenantLayout = () => {
  const [publishableKey, setPublishableKey] = useState("");

  const fetchPublishableKey = async () => {
    try {
      const response = await getPublishableKey();
      setPublishableKey(response.data);
    } catch {
      setPublishableKey("");
    }
  };

  useEffect(() => {
    fetchPublishableKey();
  }, []);

  return (
    <StripeProvider publishableKey={publishableKey}>
      <Stack
        screenOptions={{
          headerTitleStyle: { color: theme.colors.primary },
        }}
      >
        <Stack.Screen
          name="[leaseId]"
          options={{
            headerTitle: "Lease Details",
            headerTitleStyle: { color: theme.colors.primary },
          }}
        />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="maintenance/[maintenanceId]"
          options={{
            headerTitle: "Maintenance Detail",
            headerTitleStyle: { color: theme.colors.primary },
          }}
        />
        <Stack.Screen
          name="addMaintenance/index"
          options={{
            headerTitle: "Add Maintenance",
            headerTitleStyle: { color: theme.colors.primary },
          }}
        />
        <Stack.Screen
          name="contactInfo/index"
          options={{ headerTitle: "Contact Information" }}
        />
        <Stack.Screen
          name="notificationPreferences/index"
          options={{ headerTitle: "Notification Preferences" }}
        />
        <Stack.Screen
          name="privacyPolicy/index"
          options={{ headerTitle: "Privacy Policy" }}
        />
        <Stack.Screen
          name="transactionHistory/index"
          options={{ headerTitle: "Transaction History" }}
        />
        <Stack.Screen
          name="rent/index"
          options={{ headerTitle: "Rent Payment" }}
        />
        <Stack.Screen
          name="notifications/index"
          options={{ headerTitle: "Notifications" }}
        />
        <Stack.Screen
          name="termsAndConditions/index"
          options={{ headerTitle: "Terms & Conditions" }}
        />
        <Stack.Screen
          name="changePassword/index"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="pay/[leaseId]"
          options={{ headerTitle: "Payment" }}
        />
        <Stack.Screen
          name="pay/card/[leaseId]"
          options={{ headerTitle: "Credit/Debit Card" }}
        />
        <Stack.Screen
          name="pay/bank/[leaseId]"
          options={{ headerTitle: "Bank" }}
        />
      </Stack>
    </StripeProvider>
  );
};
export default TenantLayout;
