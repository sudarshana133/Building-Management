import { getProfile } from "@/api/auth";
import { theme } from "@/styles/theme";
import { getTokenPayload, handleAuthenticationFailure } from "@/utils/token";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

const Authenticated = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [managerOrTenant, setManagerOrTenant] = useState<
    "manager" | "tenant"
  >();

  useEffect(() => {
    const authenticate = async () => {
      try {
        setIsLoading(true);

        // Try to get token payload first - this will automatically refresh if needed
        const tokenPayload = await getTokenPayload();

        if (!tokenPayload) {
          // If we can't get a valid token payload, authentication failed
          await handleAuthenticationFailure();
          return;
        }

        // Try to get profile
        const profile = await getProfile();

        if (!profile) {
          // If profile call fails even with valid token, something is wrong
          await handleAuthenticationFailure();
          return;
        }

        // Set user type based on role
        setManagerOrTenant(
          profile.role === "PROPERTY_MANAGER" ? "manager" : "tenant"
        );
      } catch (error) {
        console.error("Authentication error:", error);
        await handleAuthenticationFailure();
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
