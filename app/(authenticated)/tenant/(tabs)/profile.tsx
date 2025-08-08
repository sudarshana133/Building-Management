import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

const Profile = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(["@accessToken", "@refreshToken"]);
      router.replace("/(not-authenticated)");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Button
        mode="contained"
        onPress={handleLogout}
        style={styles.logoutButton}
        buttonColor="#E53935"
        labelStyle={styles.logoutLabel}
      >
        Logout
      </Button>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: scale(16),
  },
  title: {
    fontSize: scale(20),
    marginBottom: scale(24),
    fontWeight: "bold",
  },
  logoutButton: {
    borderRadius: scale(10),
    paddingHorizontal: scale(16),
    paddingVertical: scale(4),
  },
  logoutLabel: {
    fontSize: scale(14),
    color: "#fff",
  },
});
