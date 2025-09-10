import { getAccessToken, getProfile } from "@/api/auth";
import { theme } from "@/styles/theme";
import { getRefreshToken } from "@/utils/token";
import { Redirect, router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

const Authenticated = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [managerOrTenant, setMangerOrTenant] = useState<"manager" | "tenant">();

  useEffect(() => {
    const authenticate = async () => {
      try {
        setIsLoading(true);

        // First attempt to get profile
        const profile = await getProfile();

        if (!profile) {
          const refreshToken = await getRefreshToken();

          if (!refreshToken) {
            return router.replace("/(not-authenticated)/login");
          }

          // Get new access token
          const newToken = await getAccessToken();
          await SecureStore.setItemAsync(
            "accessToken",
            newToken.data.accessToken
          );
          await SecureStore.setItemAsync(
            "refreshToken",
            newToken.data.refreshToken
          );

          // Try getting profile again with new token
          const retryProfile = await getProfile();
          if (!retryProfile) {
            throw new Error("Failed to get profile after token refresh");
          }

          setMangerOrTenant(
            retryProfile.role === "property_manager" ? "manager" : "tenant"
          );
        } else {
          setMangerOrTenant(
            profile.role === "property_manager" ? "manager" : "tenant"
          );
        }
      } catch (error) {
        console.error("Authentication error:", error);
        router.replace("/(not-authenticated)/login");
      } finally {
        setIsLoading(false);
      }
    };

    authenticate();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }
  return managerOrTenant === "manager" ? (
    <Redirect href={"/(authenticated)/manager/"} />
  ) : (
    <Redirect href={"/(authenticated)/tenant/"} />
  );
};

export default Authenticated;
