import LeaseExpirationCard from "@/components/authenticated/manager/LeaseExpirationCard";
import RentCollectedCard from "@/components/authenticated/manager/RentCollectedCard";
import ActiveMaintenaceCard from "@/components/authenticated/shared/ActiveMaintenaceCard";
import Welcome from "@/components/authenticated/shared/Welcome";
import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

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
        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push("/(authenticated)/manager/broadcast")}
          >
            <View style={styles.quickActionIcon}>
              <MaterialCommunityIcons
                name="bullhorn-outline"
                size={scale(22)}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.quickActionText}>Broadcast</Text>
          </TouchableOpacity>
        </View>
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

const styles = StyleSheet.create({
  quickActionsContainer: {
    flexDirection: "row",
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    gap: scale(12),
  },
  quickActionButton: {
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(20),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  quickActionIcon: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: theme.colors.infoBackground,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(6),
  },
  quickActionText: {
    fontSize: scale(12),
    fontWeight: "600",
    color: theme.colors.onSurface,
  },
});

export default Index;
