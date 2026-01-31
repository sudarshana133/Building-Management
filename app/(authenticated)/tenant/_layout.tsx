import { theme } from "@/styles/theme";
import { Stack } from "expo-router";
const TenantLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: { color: theme.colors.primary },
        headerBackTitle: "",
      }}
    >
      <Stack.Screen
        name="[leaseId]"
        options={{
          headerTitle: "Lease Details",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "" }} />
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
        options={{ headerTitle: "Change Password" }}
      />
      <Stack.Screen name="pay" options={{ headerTitle: "Payment" }} />
      <Stack.Screen
        name="broadcast/index"
        options={{
          headerTitle: "Manager Messages",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="lease/sign"
        options={{
          headerTitle: "Sign Lease",
          headerTitleStyle: { color: theme.colors.primary },
          presentation: "fullScreenModal",
        }}
      />
    </Stack>
  );
};
export default TenantLayout;
