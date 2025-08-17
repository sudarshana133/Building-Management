import { theme } from "@/styles/theme";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
const ManagerLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: {
          color: theme.colors.primary,
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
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
    </Stack>
  );
};
export default ManagerLayout;
const styles = StyleSheet.create({});
