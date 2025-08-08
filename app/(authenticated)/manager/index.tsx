import { useManagerUserFormStore } from "@/store/managerUserProfileForm";
import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { useUnitDetailStore } from "@/store/unitDetailForm";
import { StyleSheet, Text, View } from "react-native";
const ManagerDashboard = () => {
  const { userDetails } = useManagerUserFormStore();
  const { property } = usePropertyDetailStore();
  const { unit } = useUnitDetailStore();
  return (
    <View>
      <Text>
        {JSON.stringify({ ...userDetails, ...property, ...unit }, null, 2)}
      </Text>
    </View>
  );
};
export default ManagerDashboard;
const styles = StyleSheet.create({});
