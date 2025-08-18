import LeaseExpirationCard from "@/components/authenticated/manager/LeaseExpirationCard";
import RentCollectedCard from "@/components/authenticated/manager/RentCollectedCard";
import ActiveMaintenaceCard from "@/components/authenticated/shared/ActiveMaintenaceCard";
import Welcome from "@/components/authenticated/shared/Welcome";
import { router } from "expo-router";
import { SafeAreaView, StyleSheet } from "react-native";
import { scale } from "react-native-size-matters";
const index = () => {
  return (
    <SafeAreaView style={{ flex: 1, marginTop: scale(20) }}>
      <Welcome
        notifications={5}
        onClick={() => {
          router.push("/(authenticated)/manager/notifications");
        }}
      />
      <RentCollectedCard
        totalAmt={1000}
        totalPaidAmt={500}
        totalPendingAmt={500}
      />
      <ActiveMaintenaceCard
        openRequests={20}
        recentUser="Riya"
        recentIssue="It leaks only when I turn on the tap. Water drips from the U-pipe below."
        timeAgo="15 min ago"
      />
      <LeaseExpirationCard
        leaseTermStart="Jan 1, 2024"
        leaseTermEnd="Dec 31, 2024"
        leaseDuration="1 year"
        propertyName="Sunset Apartments"
        propertyId="Lease-001"
        propertyAddress="789 Maple Street, Denver, CO 80202, USA"
      />
    </SafeAreaView>
  );
};
export default index;
const styles = StyleSheet.create({});
