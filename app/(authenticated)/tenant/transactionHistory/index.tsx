import { getTenantLeases } from "@/api/tenant/leases";
import { getAllTransactions } from "@/api/tenant/payment";
import { TransactionData } from "@/api/tenant/payment-types";
import { LeaseDetail } from "@/api/tenant/types";
import TransactionHistoryCard from "@/components/authenticated/tenant/TransactionHistoryCard";
import DropDown from "@/components/ui/DropDown";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

interface TransactionItem {
  id: string;
  propertyName: string;
  unitNumber: string;
  propertyImage: string | number | null;
  paymentDate: Date | null;
  amount: number;
  status: "Paid" | "Failed" | "Pending";
}

const TransactionHistory = () => {
  const [transactionItems, setTransactionItems] = useState<TransactionItem[]>(
    []
  );
  const [leases, setLeases] = useState<LeaseDetail[]>([]);
  const [selectedLeaseId, setSelectedLeaseId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mapApiStatus = (status: string): "Paid" | "Failed" | "Pending" => {
    switch (status.toUpperCase()) {
      case "PAID":
        return "Paid";
      case "FAILED":
        return "Failed";
      case "PENDING":
        return "Pending";
      default:
        return "Pending";
    }
  };

  useFocusEffect(
    useCallback(() => {
      const fetchLeases = async () => {
        try {
          setLoading(true);
          const res = await getTenantLeases();
          setLeases(res.data);
          if (res.data.length > 0) {
            // Pre-select the first lease
            setSelectedLeaseId(res.data[0].connectionId);
          }
        } catch (error) {
          console.error("Error fetching leases:", error);
          setError("Failed to load your properties.");
          setLeases([]);
        } finally {
          setLoading(false);
        }
      };

      fetchLeases();
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      const fetchTransactions = async () => {
        if (!selectedLeaseId) {
          setTransactionItems([]);
          return;
        }

        setLoading(true);
        setError(null);
        try {
          const res = await getAllTransactions(selectedLeaseId);
          if (res.success && res.data) {
            const transformedData: TransactionItem[] = res.data.map(
              (item: TransactionData) => ({
                id: item.id,
                propertyName: item.propertyName,
                unitNumber: item.unitNumber,
                propertyImage: item.propertyImage,
                paymentDate: item.paymentDate
                  ? new Date(item.paymentDate)
                  : null,
                amount: item.amount,
                status: mapApiStatus(item.status),
              })
            );
            setTransactionItems(transformedData);
          } else {
            setTransactionItems([]);
          }
        } catch (error) {
          console.error("Error fetching transactions:", error);
          setError("Failed to load transaction history.");
          setTransactionItems([]);
        } finally {
          setLoading(false);
        }
      };

      fetchTransactions();
    }, [selectedLeaseId])
  );

  const handleUnitSelection = (unitId: string) => {
    const selectedLease = leases.find((lease) => lease.unitId === unitId);
    if (selectedLease) {
      setSelectedLeaseId(selectedLease.connectionId);
    }
  };

  const renderTransactionItem = ({ item }: { item: TransactionItem }) => (
    <TransactionHistoryCard
      id={item.id}
      propertyName={item.propertyName}
      propertyId={item.unitNumber}
      propertyImage={item.propertyImage}
      date={item.paymentDate}
      amount={item.amount}
      status={item.status}
    />
  );

  if (error) {
    return (
      <View style={styles.centered}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.dropdownContainer}>
        <Text style={styles.unitTitle}>Select Unit</Text>
        <DropDown
          data={leases.map((lease) => lease.unitId)}
          isSearchable={false}
          onSelecteItem={handleUnitSelection}
          placeholder="Select a Unit"
          searchPlaceholder=""
          label=""
        />
      </View>

      {loading && transactionItems.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={transactionItems}
          renderItem={renderTransactionItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyStateScreen
              image={require("@/assets/images/tenant/NoRentPayment.png")}
              title="No Transactions Found"
              subtitle="There are no past transactions for the selected unit."
            />
          }
        />
      )}
    </View>
  );
};

export default TransactionHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: scale(16),
    paddingTop: scale(20),
    paddingBottom: scale(20),
  },
  dropdownContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(12),
    backgroundColor: "#F9FAFB",
  },
  unitTitle: {
    fontSize: 15,
    marginVertical: verticalScale(7),
    marginLeft: scale(3),
    fontWeight: "600",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
