import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { useUnitDetailStore } from "@/store/unitDetailForm";
import { useUserFormStore } from "@/store/userProfileForm";
import { StyleSheet, Text, View } from "react-native";
const ManagerDashboard = () => {
  const { userDetails } = useUserFormStore();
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
