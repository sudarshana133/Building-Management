import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

const WelcomeLayout = () => {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
};

export default WelcomeLayout;
