import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function RootLayout() {
  const [status, setStatus] = useState<{
    isLoading: boolean;
    isIntroShown: boolean | null;
    isLoggedIn: boolean;
  }>({
    isLoading: true,
    isIntroShown: null,
    isLoggedIn: false,
  });

  useEffect(() => {
    const checkIntroStatus = async () => {
      try {
        const [introShown, accessToken] = await Promise.all([
          AsyncStorage.getItem("isIntroShown"),
          AsyncStorage.getItem("@accessToken"),
        ]);
        setStatus({
          isLoading: false,
          isIntroShown: introShown === "true",
          isLoggedIn: !!accessToken,
        });
      } catch (error) {
        console.log(error);
        setStatus({
          isLoading: false,
          isIntroShown: false,
          isLoggedIn: false,
        });
      }
    };

    checkIntroStatus();
  }, []);

  if (status.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }
  console.log(status);
  return (
    <>
      <StatusBar style="dark" />
      {status.isIntroShown ? (
        <Stack screenOptions={{ headerShown: false }}>
          {status.isLoggedIn ? (
            <Stack.Screen name="(authenticated)/index" />
          ) : (
            <Stack.Screen name="(non-authenticated)/index" />
          )}
        </Stack>
      ) : (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
        </Stack>
      )}
    </>
  );
}
