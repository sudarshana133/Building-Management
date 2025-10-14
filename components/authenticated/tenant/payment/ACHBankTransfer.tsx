import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
const ACHBankTransfer = () => {
  const [name, setName] = useState("");
  const [clientSecret, setClientSecret] = useState("");

  const fetchPaymentIntent = async () => {};
  return (
    <View>
      <Text>ACHBankTransfer</Text>
    </View>
  );
};
export default ACHBankTransfer;
const styles = StyleSheet.create({});
