import LeaseExpirationCard from "@/components/authenticated/manager/LeaseExpirationCard";
import RentCollectedCard from "@/components/authenticated/manager/RentCollectedCard";
import ActiveMaintenaceCard from "@/components/authenticated/shared/ActiveMaintenaceCard";
import Welcome from "@/components/authenticated/shared/Welcome";
import { theme } from "@/styles/theme";
import { router } from "expo-router";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Welcome
          notifications={5}
          onClick={() => {
            router.push("/(authenticated)/manager/notifications");
          }}
          onProfileIconClick={() => {
            router.push({
              pathname: "/(authenticated)/manager/personalInfo"
            })
          }}
        />
        <RentCollectedCard
          totalAmt={1000}
          totalPaidAmt={500}
          totalPendingAmt={500}
        />
        <ActiveMaintenaceCard />
        <LeaseExpirationCard />
      </ScrollView>
    </SafeAreaView>
  );
};
export default Index;
