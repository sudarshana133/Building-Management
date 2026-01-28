import { useNotificationStore } from "@/store/notificationStore";
import { Stack } from "expo-router";
import { useEffect } from "react";

const AuthenticatedLayout = () => {
  const { initialize, cleanup } = useNotificationStore();

  useEffect(() => {
    initialize();
    return () => cleanup();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="manager" />
      <Stack.Screen name="tenant" />
    </Stack>
  );
};

export default AuthenticatedLayout;
