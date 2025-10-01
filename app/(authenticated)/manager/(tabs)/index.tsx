import LeaseExpirationCard from "@/components/authenticated/manager/LeaseExpirationCard";
import RentCollectedCard from "@/components/authenticated/manager/RentCollectedCard";
import ActiveMaintenaceCard from "@/components/authenticated/shared/ActiveMaintenaceCard";
import Welcome from "@/components/authenticated/shared/Welcome";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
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
      <ActiveMaintenaceCard />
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
export default Index;
