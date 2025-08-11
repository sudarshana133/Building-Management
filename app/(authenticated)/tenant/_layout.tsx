import { Stack } from "expo-router";
import { theme } from "./(tabs)/_layout";
const TenantLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[leaseId]"
        options={{
          headerTitle: "Lease Details",
          headerTitleStyle: { color: theme.colors.primary },
        }}
      />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="maintenance/[leaseId]"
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
        name="chat/[chatId]"
      />
    </Stack>
  );
};
export default TenantLayout;
