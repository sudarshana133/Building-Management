import { theme } from "@/styles/theme";
import { Stack } from "expo-router";
const ManagerLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: {
          color: theme.colors.primary,
        },
        headerBackTitle: "",
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "" }} />
      <Stack.Screen
        name="addProperty/index"
        options={{ headerTitle: "Add Property" }}
      />
      <Stack.Screen
        name="[leaseId]"
        options={{
          headerTitle: "Lease Details",
        }}
      />
      <Stack.Screen
        name="personalInfo/index"
        options={{
          headerTitle: "Personal Information",
        }}
      />
      <Stack.Screen
        name="addTenant/index"
        options={{
          headerTitle: "Add Tenant",
        }}
      />
      <Stack.Screen
        name="notifications/index"
        options={{
          headerTitle: "Notifications",
        }}
      />
      <Stack.Screen
        name="notificationPreferences/index"
        options={{
          headerTitle: "Notifications",
        }}
      />
      <Stack.Screen
        name="privacyPolicy/index"
        options={{
          headerTitle: "Privacy Policy",
        }}
      />
      <Stack.Screen
        name="tenant/[tenantId]"
        options={{
          headerTitle: "Tenant Details",
        }}
      />
      <Stack.Screen
        name="maintenance/[maintenanceId]"
        options={{
          headerTitle: "Maintenance Detail",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="property/[propertyId]"
        options={{
          headerTitle: "Property Details",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="unit/[unitId]"
        options={{
          headerTitle: "Unit Details",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="addUnit/[[...params]]"
        options={{
          headerTitle: "Add Unit",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="editProperty/[propertyId]"
        options={{
          headerTitle: "Edit Property",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="broadcast/index"
        options={{
          headerTitle: "Broadcasts",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen
        name="broadcast/create"
        options={{
          headerTitle: "Create Broadcast",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
    </Stack>
  );
};
export default ManagerLayout;
