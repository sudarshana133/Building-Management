import PropertyCard from "@/components/authenticated/manager/PropertyCard";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { Lease } from "@/types/shared/lease";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
const Property = () => {
  const [leases, setLeases] = useState<Lease[]>([]);
  const [search, setSearch] = useState("");
  const leaseDetails = {
    id: "Lease-001",
    address: "789 Maple Street, Denver, CO 80202, USA",
    landlord: "Michael Thompson",
    leaseTerm: "Jan 1, 2024 - Dec 31, 2024",
    duration: "1 Year",
    rent: "$500/Month",
    lateCharges: "5% of rent amount after 10 days overdue",
  };
  useEffect(() => {
    (async () => {
      try {
        // TODO -> get leases from api later
        setLeases(Array.from({ length: 10 }).map(() => leaseDetails));
      } catch (error) {
        setLeases([]);
      }
    })();
  }, []);
  return (
    <SafeAreaView style={styles.safe}>
      {leases.length > 0 ? (
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Search Container */}
          {/* <View style={styles.searchContainer}>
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
                      color="#9CA3AF"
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
          </View> */}
          {leases.map((lease, index) => (
            // <Pressable
            //   key={index}
            //   onPress={() => {
            //     router.push({
            //       pathname: "/(authenticated)/manager/[leaseId]",
            //       params: { leaseId: leaseDetails.id },
            //     });
            //   }}
            // >
            //   <LeaseOverview
            //     // image="https://i.imgur.com/RIj7FVo.png"
            //     address={leaseDetails.address}
            //     landlord={leaseDetails.landlord}
            //     leaseTerm={leaseDetails.leaseTerm}
            //     duration={leaseDetails.duration}
            //     rent={leaseDetails.rent}
            //     lateCharges={leaseDetails.lateCharges}
            //     isHeaderRequired={false}
            //   />
            // </Pressable>
            <PropertyCard
              key={index}
              propertyName="Sunset Apartments"
              propertyType="Apartment"
              propertyAddress="789 Maple Street, Denver, CO 80202, USA"
              propertyImages={[
                require("@/assets/images/dummy/apartment-img1.png"),
                require("@/assets/images/dummy/apartment-img1.png"),
                require("@/assets/images/dummy/apartment-img1.png"),
              ]}
              propertyUnits={10}
              propertyTenants={5}
              numberOfBedrooms={3}
              numberOfBathrooms={2}
              sqaureFeet={1500}
              onViewDetails={() =>
                router.push({
                  pathname: "/(authenticated)/manager/[leaseId]",
                  params: { leaseId: leaseDetails.id },
                })
              }
            />
          ))}
        </ScrollView>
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
    </SafeAreaView>
  );
};
export default Property;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F6F9FF",
  },
  container: {
    paddingBottom: verticalScale(24),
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
