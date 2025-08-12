import { AntDesign, Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import {
  MD3LightTheme as DefaultTheme,
  PaperProvider,
} from "react-native-paper";
import { scale } from "react-native-size-matters";

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#2F61D5",
    background: "#F6F6F9",
    surface: "#FFFFFF",
    onSurface: "#1A1A3C",
  },
};

export default function TabLayout() {
  const router = useRouter();

  const handleAddMaintenance = () => {
    router.push("/(authenticated)/tenant/addMaintenance");
  };
  return (
    <PaperProvider theme={theme}>
      <Tabs screenOptions={{ tabBarActiveTintColor: "#2F61D5" }}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <FontAwesome size={28} name="home" color={color} />
            ),
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="lease"
          options={{
            title: "Lease",
            tabBarIcon: ({ color }) => (
              <Ionicons name="receipt-outline" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="maintenance"
          options={{
            title: "Maintenance",
            tabBarIcon: ({ color }) => (
              <Ionicons name="settings" size={24} color={color} />
            ),
            headerRight: () => (
              <TouchableOpacity
                style={{ marginRight: scale(20) }}
                onPress={handleAddMaintenance}
              >
                <AntDesign name="plus" size={24} color="black" />
              </TouchableOpacity>
            ),
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: "Chat",
            tabBarIcon: ({ color }) => (
              <Ionicons name="chatbubble-outline" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <FontAwesome name="user-o" size={24} color={color} />
            ),
            headerTintColor: theme.colors.primary,
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
