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
    </Stack>
  );
};
export default TenantLayout;
