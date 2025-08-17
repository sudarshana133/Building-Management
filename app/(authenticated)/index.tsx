import { getProfile } from "@/api/auth";
import { theme } from "@/styles/theme";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
const Authenticated = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [managerOrTenant, setMangerOrTenant] = useState<"manager" | "tenant">();
  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const res = await getProfile();
        if (res == null) {
          router.push("/(not-authenticated)/login");
        }
        if (res != null) {
          setMangerOrTenant(
            res.role === "property_manager" ? "manager" : "tenant"
          );
        }
      } catch (error) {
        router.push("/(not-authenticated)/login");
      } finally {
        setIsLoading(false);
      }
    })();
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
