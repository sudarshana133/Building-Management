import { getTenantLeases } from "@/api/tenant/leases";
import LeaseOverview from "@/components/authenticated/shared/LeaseOverview";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { theme } from "@/styles/theme";
import { Lease } from "@/types/shared/lease";
import { dateFormatFromString } from "@/utils/date-format";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const Leases = () => {
  const [search, setSearch] = useState("");
  const [leases, setLeases] = useState<Lease[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Filter leases based on search input
  const filteredLeases = useMemo(() => {
    if (!search.trim()) {
      return leases;
    }

    const searchTerm = search.toLowerCase().trim();
    return leases.filter(
      (lease) =>
        lease.propertyName.toLowerCase().includes(searchTerm) ||
        lease.id.toString().toLowerCase().includes(searchTerm)
    );
  }, [leases, search]);

  const getLeases = async () => {
    try {
      setLoading(true);
      const res = await getTenantLeases();
      console.log(res);
      setLeases(
        res.data.map((lease) => {
          const start = new Date(lease.startDate);
          const end = new Date(lease.endDate);

          // Difference in milliseconds
          const diffMs = end.getTime() - start.getTime();

          // Convert to days
          const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

          // Optionally convert to months/years
          const diffMonths = Math.floor(diffDays / 30);
          const diffYears = Math.floor(diffMonths / 12);

          let duration = "";
          if (diffYears > 0) {
            duration = `${diffYears} year${diffYears > 1 ? "s" : ""}`;
          } else if (diffMonths > 0) {
            duration = `${diffMonths} month${diffMonths > 1 ? "s" : ""}`;
          } else {
            duration = `${diffDays} day${diffDays > 1 ? "s" : ""}`;
          }

          return {
            id: lease.id,
            propertyName: lease.propertyName,
            rent: lease.monthlyRent.toString(),
            landlord: "",
            address: "",
            duration,
            leaseTerm: `${dateFormatFromString(
              lease.startDate
            )} - ${dateFormatFromString(lease.endDate)}`,
            lateCharges: "",
          };
        })
      );
    } catch {
      setLeases([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLeases();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={getLeases} />
      }
    >
      {leases.length > 0 ? (
        <>
          {/* Search Container */}
          <View style={styles.searchContainer}>
            <TextInput
              label=""
              placeholder="Search by ID or Property"
              value={search}
              onChangeText={setSearch}
              mode="outlined"
              style={styles.searchInput}
              left={
                <TextInput.Icon
                  icon={() => (
                    <Ionicons
                      name="search"
                      size={moderateScale(20)}
                      color={theme.colors.secondary}
                    />
                  )}
                />
              }
              outlineStyle={styles.searchOutline}
              contentStyle={styles.searchContent}
              placeholderTextColor="#9CA3AF"
              theme={{
                colors: {
                  outline: "#E5E7EB",
                  onSurfaceVariant: "#9CA3AF",
                },
              }}
            />
          </View>

          {/* Show filtered results or no results message */}
          {filteredLeases.length > 0 ? (
            filteredLeases.map((lease, index) => (
              <Pressable
                key={lease.id} // Use lease.id instead of index for better performance
                onPress={() => {
                  router.push({
                    pathname: "/(authenticated)/tenant/[leaseId]",
                    params: { leaseId: lease.id },
                  });
                }}
              >
                <LeaseOverview
                  address={lease.address}
                  landlord={lease.landlord}
                  leaseTerm={lease.leaseTerm}
                  duration={lease.duration}
                  rent={lease.rent}
                  lateCharges={lease.lateCharges}
                  isHeaderRequired={false}
                  propertyName={lease.propertyName}
                />
              </Pressable>
            ))
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                marginTop: verticalScale(100),
              }}
            >
              <EmptyStateScreen
                image={require("@/assets/images/tenant/NoLeaseFound.png")}
                title="No Matching Leases"
                subtitle={`No leases found matching "${search}". Try a different search term.`}
              />
            </View>
          )}
        </>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <EmptyStateScreen
            image={require("@/assets/images/tenant/NoLeaseFound.png")}
            title="No Lease Available"
            subtitle="Once a lease is assigned to your unit, it will appear here."
          />
        </View>
      )}
    </ScrollView>
  );
};

export default Leases;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F6F9FF",
    paddingBottom: verticalScale(24),
    flexGrow: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(16),
    paddingHorizontal: scale(16),
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(16),
    marginRight: scale(12),
  },
  searchOutline: {
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: moderateScale(12),
  },
  searchContent: {
    paddingLeft: scale(8),
    fontSize: moderateScale(16),
    color: "#374151",
  },
  filterButton: {
    width: moderateScale(48),
    height: moderateScale(48),
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(12),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
});
