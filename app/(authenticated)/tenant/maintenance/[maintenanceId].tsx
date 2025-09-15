import MaintenanceImageCarousel from "@/components/authenticated/tenant/MaintenanceImageCarousel";
import MaintenanceRequest from "@/components/authenticated/tenant/MaintenanceRequestDetail";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";

const MaintenanceRequestPage = () => {
  const { maintenanceId } = useLocalSearchParams();

  // Sample maintenance images - replace with actual data
  //   const maintenanceImages = [
  //     {
  //       uri: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&h=600&fit=crop",
  //     }, // Broken TV
  //     {
  //       uri: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&h=600&fit=crop",
  //     }, // TV repair
  //     {
  //       uri: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=600&fit=crop",
  //     }, // Electronics repair
  //   ];

  // Alternative: If you want to use local images (like the apartment images)
  const maintenanceImages = [
    require("@/assets/images/dummy/broken-tv.png"),
    require("@/assets/images/dummy/broken-tv.png"),
    require("@/assets/images/dummy/broken-tv.png"),
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Image Carousel */}
        <MaintenanceImageCarousel
          images={maintenanceImages}
          height={verticalScale(250)}
        />

        {/* Maintenance Request Details */}
        <MaintenanceRequest />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MaintenanceRequestPage;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(20),
  },
});
