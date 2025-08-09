import Welcome from "@/components/authenticated/shared/Welcome";
import DueDateCard from "@/components/authenticated/tenant/DueDateCard";
import LeaseOverview from "@/components/authenticated/tenant/LeaseOverview";
import LeaseSummary from "@/components/authenticated/tenant/LeaseSummary";
import RentSummary from "@/components/authenticated/tenant/RentSummary";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  useEffect(() => {
    (async () => {
      const [accessToken, refreshToken] = await Promise.all([
        AsyncStorage.getItem("@accessToken"),
        AsyncStorage.getItem("@refreshToken"),
      ]);
      console.log("Access token ", accessToken);
      console.log("Refresh token ", refreshToken);
    })();
  });
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Welcome name="John" email="jhon12@gmail.com" notifications={5} />
        <DueDateCard amount="12,000" dueDate="Jan 1, 2025" />
        <LeaseSummary
          // image="https://i.imgur.com/RIj7FVo.png"
          address="789 Maple Street, Denver, CO 80202, USA"
          dates="Jan 1, 2024 - Dec 31, 2024"
          openRequests={20}
          recentUser="Riya"
          recentIssue="It leaks only when I turn on the tap. Water drips from the U-pipe below."
          timeAgo="15 min ago"
        />
        <RentSummary
          status="Pending"
          title="Sunset Apartments"
          unit="Lease-001 • Unit 3B"
          amount="1,200"
          dueDate="Jan 1, 2025"
          leaseId="Lease-001"
        />
        <LeaseOverview
          // image="https://i.imgur.com/RIj7FVo.png"
          address="789 Maple Street, Denver, CO 80202, USA"
          landlord="Michael Thompson"
          leaseTerm="Jan 1, 2024 - Dec 31, 2024"
          duration="1 Year"
          rent="$500/Month"
          lateCharges="5% of rent amount after 10 days overdue"
          isHeaderRequired={true}
        />
        {/* <MaintenanceCard
          title="Silver Birch Villa"
          status="In Progress"
          category="Plumbing"
          description="Water dripping from under the kitchen sink. Getting worse daily."
          images={[
            "https://i.imgur.com/MeW25wM.jpg",
            "https://i.imgur.com/MeW25wM.jpg",
            "https://i.imgur.com/MeW25wM.jpg",
          ]}
          submittedDate="Jan 15, 2025"
          managerUpdate="Plumber scheduled for tomorrow 2PM"
        /> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F9FF" },
  container: { paddingBottom: 24 },
});
