import TransactionHistoryCard from "@/components/authenticated/tenant/TransactionHistoryCard";
import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { scale } from "react-native-size-matters";

interface TransactionItem {
  id: string;
  propertyName: string;
  propertyId: string;
  propertyImage: string | number;
  date: Date;
  amount: number;
  status: "Paid" | "Failed";
}

const TransactionHistory = () => {
  const [transactionItems, setTransactionItems] = useState<TransactionItem[]>([
    {
      id: "1",
      propertyName: "Sunset Villa",
      propertyId: "SV-001",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2024-01-15"),
      amount: 2500,
      status: "Paid",
    },
    {
      id: "2",
      propertyName: "Ocean View Apartment",
      propertyId: "OVA-202",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2024-01-10"),
      amount: 1800,
      status: "Paid",
    },
    {
      id: "3",
      propertyName: "Downtown Loft",
      propertyId: "DL-105",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2023-12-28"),
      amount: 3200,
      status: "Failed",
    },
    {
      id: "4",
      propertyName: "Garden House",
      propertyId: "GH-078",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2023-12-15"),
      amount: 2100,
      status: "Paid",
    },
    {
      id: "5",
      propertyName: "City Center Studio",
      propertyId: "CCS-045",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2023-11-20"),
      amount: 1500,
      status: "Paid",
    },
    {
      id: "6",
      propertyName: "Riverside Cottage",
      propertyId: "RC-089",
      propertyImage: require("@/assets/images/dummy/property.png"),
      date: new Date("2023-11-12"),
      amount: 2800,
      status: "Failed",
    },
  ]);

  const renderTransactionItem = ({ item }: { item: TransactionItem }) => (
    <TransactionHistoryCard
      id={item.id}
      propertyName={item.propertyName}
      propertyId={item.propertyId}
      propertyImage={item.propertyImage}
      date={item.date}
      amount={item.amount}
      status={item.status}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={transactionItems}
        renderItem={renderTransactionItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TransactionHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  listContainer: {
    paddingHorizontal: scale(16),
    paddingTop: scale(20),
    paddingBottom: scale(20),
  },
});
