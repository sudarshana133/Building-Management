import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { toastConfig } from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { Stack } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { PaperProvider } from "react-native-paper";
import Toast from "react-native-toast-message";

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

  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  // Check network status
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  // Check intro and auth status
  useEffect(() => {
    const checkIntroStatus = async () => {
      try {
        const [introShown, accessToken] = await Promise.all([
          AsyncStorage.getItem("isIntroShown"),
          SecureStore.getItemAsync("accessToken"),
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

  const refreshConnection = async () => {
    const state = await NetInfo.refresh();
    setIsConnected(state.isConnected);
    // Optionally, you could also show a brief loading indicator
  };
  // If not connected, render offline screen immediately
  if (isConnected === false) {
    return (
      <PaperProvider theme={theme}>
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#F6F6F9" }}>
          <StatusBar style="dark" />
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <EmptyStateScreen
              image={require("@/assets/images/NoInternet.png")}
              title="No Internet Found"
              subtitle="Oh no! Lost Internet Please retry"
              isButtonRequired={true}
              onPress={refreshConnection}
            />
          </View>
        </GestureHandlerRootView>
      </PaperProvider>
    );
  }

  // Show loading while data is loading and we don't have connectivity status yet
  if (status.isLoading || isConnected === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  console.log(status);
  // Main app content
  return (
    <>
      <PaperProvider theme={theme}>
        <GestureHandlerRootView>
          <StatusBar style="dark" />
          {status.isIntroShown ? (
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Protected guard={status.isLoggedIn}>
                <Stack.Screen name="(authenticated)/index" />
              </Stack.Protected>
              <Stack.Protected guard={!status.isLoggedIn}>
                <Stack.Screen name="(not-authenticated)" />
              </Stack.Protected>
            </Stack>
          ) : (
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
            </Stack>
          )}
          <Toast config={toastConfig} />
        </GestureHandlerRootView>
      </PaperProvider>
    </>
  );
}
