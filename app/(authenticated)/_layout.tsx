import { Stack } from "expo-router";

const AuthenticatedLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="manager" />
      <Stack.Screen name="tenant" />
    </Stack>
  );
};

export default AuthenticatedLayout;
