import { getProperties } from "@/api/manager/property";
import { PropertyData } from "@/api/manager/types";
import PropertyCard from "@/components/authenticated/manager/PropertyCard";
import PropertySkeleton from "@/components/authenticated/manager/skeletons/PropertySkeleton";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
const Property = () => {
  const [properties, setProperties] = useState<PropertyData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProperties = useCallback(async () => {
    try {
      const properties = await getProperties();
      setProperties(properties.data);
    } catch {
      setProperties([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadProperties = async () => {
        setIsLoading(true);
        await fetchProperties();
        if (isActive) setIsLoading(false);
      };

      loadProperties();

      return () => (isActive = false);
    }, [fetchProperties])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const properties = await getProperties();
      setProperties(properties.data);
    } catch {
      setProperties([]);
    } finally {
      setRefreshing(false);
    }
  }, []);

  if (isLoading) {
    return <PropertySkeleton />;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {!isLoading && properties.length > 0 ? (
        properties.map((property) => (
          <PropertyCard
            key={property.id}
            propertyName={property.name}
            propertyType={property.propertyType}
            propertyAddress={property.address}
            propertyImages={[
              require("@/assets/images/dummy/apartment-img1.png"),
              require("@/assets/images/dummy/apartment-img1.png"),
              require("@/assets/images/dummy/apartment-img1.png"),
            ]}
            propertyUnits={property.totalUnits}
            vacantUnits={property.vacantUnits}
            occupiedUnits={property.occupiedUnits}
            underMaintenanceUnits={property.underMaintenanceUnits}
            onViewDetails={() =>
              router.push({
                pathname: "/(authenticated)/manager/property/[propertyId]",
                params: { propertyId: property.id },
              })
            }
            onAddUnitClick={() => {
              router.push({
                pathname: "/(authenticated)/manager/addUnit/[[...params]]",
                params: { propertyId: property.id },
              });
            }}
          />
        ))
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
            title="No Properties Found"
            subtitle="You have not added any properties yet. Add one to get started."
          />
        </View>
      )}
    </ScrollView>
  );
};
export default Property;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F6F9FF",
  },
  container: {
    flexGrow: 1,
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
