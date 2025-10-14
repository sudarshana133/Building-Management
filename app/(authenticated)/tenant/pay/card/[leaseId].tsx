import CardPayment from "@/components/authenticated/tenant/payment/CardPayment";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";
const CardPaymentScreen = () => {
  const { leaseId } = useLocalSearchParams<{ leaseId: string }>();
  return (
    <View>
      <CardPayment />
    </View>
  );
};
export default CardPaymentScreen;
const styles = StyleSheet.create({});
