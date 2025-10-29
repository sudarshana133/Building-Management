import MaintenanceCard from "@/components/authenticated/shared/MaintenanceCard";
import Welcome from "@/components/authenticated/shared/Welcome";
import LeaseSummary from "@/components/authenticated/tenant/LeaseSummary";
import PaymentSummaryCard from "@/components/authenticated/tenant/PaymentSummaryCard";
import RentSummary from "@/components/authenticated/tenant/RentSummary";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Welcome notifications={5} />
        <PaymentSummaryCard />
        <LeaseSummary />
        <RentSummary />
        <MaintenanceCard
          id="Maintenance-001"
          title="Silver Birch Villa"
          status="In Progress"
          category="Plumbing"
          description="Water dripping from under the kitchen sink. Getting worse daily."
          images={[
            require("@/assets/images/dummy/dripping-water.png"),
            require("@/assets/images/dummy/dripping-water.png"),
            require("@/assets/images/dummy/dripping-water.png"),
          ]}
          submittedDate="Jan 15, 2025"
          managerUpdate="Plumber scheduled for tomorrow 2PM"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F9FF" },
  container: { paddingBottom: 24 },
});
