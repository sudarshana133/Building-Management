import { Entypo } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Button } from "react-native-paper";
const ProfileSelectModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <View>
      <Button onPress={onClose}>
        <Entypo name="chevron-down" size={24} color="black" />
      </Button>
    </View>
  );
};
export default ProfileSelectModal;
const styles = StyleSheet.create({});
