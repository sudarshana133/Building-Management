import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button } from "react-native-paper";
const Profile = () => {
  return (
    <View>
      <Button
        onPress={async () => {
          await AsyncStorage.multiRemove(["@accessToken", "@refreshToken"]);
          router.push("/(not-authenticated)");
        }}
      >
        Logout
      </Button>
    </View>
  );
};
export default Profile;
const styles = StyleSheet.create({});
