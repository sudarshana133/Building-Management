import { Stack } from "expo-router";
const TenantLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[leaseId]"
        options={{
          headerTitle: "Lease Details",
          headerTitleStyle: { color: "#2F61D5" },
        }}
      />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="maintenance/[leaseId]"
        options={{
          headerTitle: "Maintenance Detail",
          headerTitleStyle: { color: "#2F61D5" },
        }}
      />
    </Stack>
  );
};
export default TenantLayout;
