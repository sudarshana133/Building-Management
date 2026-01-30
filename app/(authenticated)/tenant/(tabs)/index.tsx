import Welcome from "@/components/authenticated/shared/Welcome";
import LeaseSummary from "@/components/authenticated/tenant/LeaseSummary";
import ManagerMessagesCarousel from "@/components/authenticated/tenant/ManagerMessagesCarousel";
import PaymentSummaryCard from "@/components/authenticated/tenant/PaymentSummaryCard";
import RentSummary from "@/components/authenticated/tenant/RentSummary";
import { router } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Welcome
          notifications={5}
          onProfileIconClick={() => {
            router.push({
              pathname: "/(authenticated)/tenant/contactInfo"
            })
          }} />
        <ManagerMessagesCarousel />
        <PaymentSummaryCard />
        <LeaseSummary />
        <RentSummary />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F9FF" },
  container: { paddingBottom: 24 },
});
