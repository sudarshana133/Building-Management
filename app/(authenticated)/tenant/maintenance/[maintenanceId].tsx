import MaintenanceImageCarousel from "@/components/authenticated/tenant/MaintenanceImageCarousel";
import MaintenanceRequest from "@/components/authenticated/tenant/MaintenanceRequestDetail";
import { useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";

const MaintenanceRequestPage = () => {
  const { maintenanceId } = useLocalSearchParams();
  const [refreshing, setRefreshing] = useState(false);

  // Sample maintenance images - replace with actual data
  const maintenanceImages = [
    require("@/assets/images/dummy/broken-tv.png"),
    require("@/assets/images/dummy/broken-tv.png"),
    require("@/assets/images/dummy/broken-tv.png"),
  ];

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2F61D5" // iOS spinner color
            colors={["#2F61D5"]} // Android spinner color
            progressBackgroundColor="#ffffff" // Android background
            title="Pull to refresh..." // iOS title
            titleColor="#666666" // iOS title color
          />
        }
      >
        {/* Image Carousel */}
        <MaintenanceImageCarousel
          images={maintenanceImages}
          height={verticalScale(250)}
        />

        {/* Maintenance Request Details */}
        <MaintenanceRequest
          maintenanceId={maintenanceId as string}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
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
