import OnBoarding from "@/components/non-authenticated/OnBoarding";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

const MainPage = () => {
  const [status, setStatus] = useState<{
    isLoading: boolean;
    isIntroShown: boolean;
    isLoggedIn: boolean;
  }>({
    isLoading: true,
    isIntroShown: false,
    isLoggedIn: false,
  });

  useEffect(() => {
    const checkStatus = async () => {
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
      } catch {
        setStatus({
          isLoading: false,
          isIntroShown: false,
          isLoggedIn: false,
        });
      }
    };
    checkStatus();
  }, []);

  if (status.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // If user already saw intro and is logged in, go to authenticated area
  if (status.isIntroShown && status.isLoggedIn) {
    return <Redirect href="/(authenticated)" />;
  }

  // If user already saw intro but not logged in, go to welcome screen
  if (status.isIntroShown) {
    return <Redirect href="/(not-authenticated)" />;
  }

  // First time user - show onboarding
  return <OnBoarding />;
};
export default MainPage;
