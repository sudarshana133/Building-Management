import { MaintenanceRequestDetail } from "@/components/authenticated/manager/MaintenanceRequestDetail";
import { theme } from "@/styles/theme";
import { useLocalSearchParams } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";

const MaintenanceRequestPage = () => {
  const { maintenanceId } = useLocalSearchParams();
  const [refreshing, setRefreshing] = useState(false);
  const childRefetchRef = useRef<(() => Promise<void>) | null>(null);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      if (childRefetchRef.current) {
        await childRefetchRef.current();
      }
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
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
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
            progressBackgroundColor="#ffffff"
            title="Pull to refresh..."
            titleColor="#666666"
          />
        }
      >
        <MaintenanceRequestDetail
          maintenanceId={maintenanceId as string}
          onRefresh={onRefresh}
          setRefetchFunction={(fn) => {
            childRefetchRef.current = fn;
          }}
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
