import { theme } from "@/styles/theme";
import {
  AntDesign,
  EvilIcons,
  FontAwesome,
  FontAwesome6,
  Ionicons,
} from "@expo/vector-icons";
import { router, Tabs } from "expo-router";
import { SafeAreaView, TouchableOpacity } from "react-native";
import { scale } from "react-native-size-matters";
const TabLayout = () => {
  const handleAddProperty = () => {
    router.push("/(authenticated)/manager/addProperty");
  };
  const handleAddTenant = () => {
    router.push("/(authenticated)/manager/addTenant");
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: theme.colors.primary,
          headerTintColor: theme.colors.primary,
        }}
      >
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
          name="tenant"
          options={{
            title: "Tenant",
            tabBarIcon: ({ color }) => (
              <FontAwesome6 name="users" size={24} color={color} />
            ),
            headerTitle: "Tenant",
            headerRight: () => (
              <TouchableOpacity
                style={{ marginRight: scale(20) }}
                onPress={handleAddTenant}
              >
                <AntDesign name="plus" size={24} color="black" />
              </TouchableOpacity>
            ),
          }}
        />
        <Tabs.Screen
          name="property"
          options={{
            title: "Property",
            tabBarIcon: ({ color }) => (
              <EvilIcons name="chart" size={35} color={color} />
            ),
            headerTitle: "Property List",
            headerRight: () => (
              <TouchableOpacity
                style={{ marginRight: scale(20) }}
                onPress={handleAddProperty}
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
            headerTitle: "Chat",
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
    </SafeAreaView>
  );
};
export default TabLayout;
