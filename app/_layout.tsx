import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function RootLayout() {
  const [introStatus, setIntroStatus] = useState<{
    isLoading: boolean;
    isShown: boolean | null;
  }>({
    isLoading: true,
    isShown: null,
  });

  useEffect(() => {
    const checkIntroStatus = async () => {
      try {
        const introShown = await AsyncStorage.getItem("isIntroShown");
        setIntroStatus({
          isLoading: false,
          isShown: introShown === "true",
        });
      } catch (error) {
        setIntroStatus({
          isLoading: false,
          isShown: false,
        });
      }
    };

    checkIntroStatus();
  }, []);

  if (introStatus.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      {introStatus.isShown ? (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(not-authenticated)" />
        </Stack>
      ) : (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
        </Stack>
      )}
    </>
  );
}
