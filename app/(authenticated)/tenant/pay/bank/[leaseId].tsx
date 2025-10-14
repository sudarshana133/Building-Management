import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
const BankPayment = () => {
  const { leaseId } = useLocalSearchParams<{ leaseId: string }>();
  return (
    <View>
      <Text>BankPayment,{leaseId}</Text>
    </View>
  );
};
export default BankPayment;
const styles = StyleSheet.create({});
