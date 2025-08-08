import { Stack } from "expo-router";
const SignupLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerTitle: "" }} />
      <Stack.Screen name="tenant/index" options={{ headerTitle: "" }} />
      <Stack.Screen name="manager/index" options={{ headerTitle: "" }} />
    </Stack>
  );
};
export default SignupLayout;
