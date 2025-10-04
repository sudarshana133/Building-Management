import { getTenants } from "@/api/manager/tenant";
import TenantsSkeleton from "@/components/authenticated/manager/skeletons/TenantsSkeleton";
import TenantCard from "@/components/authenticated/manager/TenantCard";
import CustomModal from "@/components/ui/CustomModal";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { theme } from "@/styles/theme";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { verticalScale } from "react-native-size-matters";

interface TenantData {
  tenantId: string;
  image: string | number | null;
  tenantName: string;
  unitName: string;
  propertyAddress: string;
  leaseStartDate: Date;
  leaseEndDate: Date;
  rentAmount: number;
  paidOn?: Date | null;
}

const Tenant = () => {
  const [tenants, setTenants] = useState<TenantData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [isloading, setIsLoading] = useState(false);

  const loadTenants = async (): Promise<TenantData[]> => {
    try {
      setIsLoading(true);
      const res = await getTenants();
      return res.data.map((item) => ({
        tenantName: item.tenantName,
        unitName: item.unitName,
        propertyAddress: item.propertyAddress,
        leaseStartDate: new Date(item.rentStart),
        leaseEndDate: new Date(item.rentEnd),
        paidOn: item.lastPaidOn ? new Date(item.lastPaidOn) : null,
        rentAmount: item.rentAmount,
        image: item.tenantImage,
        tenantId: item.tenantId,
      }));
    } catch {
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      let isCancelled = false;

      const fetchTenants = async () => {
        try {
          const data = await loadTenants();
          if (!isCancelled) {
            setTenants(data);
          }
        } catch (error) {
          console.error("Error loading tenants:", error);
        }
      };

      fetchTenants();

      return () => {
        isCancelled = true;
      };
    }, [])
  );

  // Handle pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await loadTenants();
      setTenants(data);
    } catch (error) {
      console.error("Error refreshing tenants:", error);
      // Handle error (show toast, etc.)
    } finally {
      setRefreshing(false);
    }
  };

  const handlePopup = (tenantId: string) => {
    console.log("Delete tenant:", tenantId);
    setIsModalOpen(true);
    setSelectedTenantId(tenantId);
  };
  const handleDelete = () => {
    if (selectedTenantId) {
      // TODO: Show confirmation modal before deleting
      setTenants((prev) =>
        prev.filter((tenant) => tenant.tenantId !== selectedTenantId)
      );
      setIsModalOpen(false);
      setSelectedTenantId(null);
    }
  };

  const handleViewDetails = (tenantId: string) => {
    router.push({
      pathname: "/(authenticated)/manager/tenant/[tenantId]",
      params: { tenantId: tenantId },
    });
  };

  if (isloading) {
    return <TenantsSkeleton />;
  }
  return (
    <ScrollView
      contentContainerStyle={styles.scrollViewContent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.colors.primary}
          colors={[theme.colors.primary]}
          progressBackgroundColor="#FFFFFF"
        />
      }
    >
      {tenants.length > 0 ? (
        tenants.map((tenant, index) => (
          <TenantCard
            key={index}
            tenantId={tenant.tenantId}
            image={tenant.image}
            tenantName={tenant.tenantName}
            unitName={tenant.unitName}
            propertyAddress={tenant.propertyAddress}
            leaseStartDate={tenant.leaseStartDate}
            leaseEndDate={tenant.leaseEndDate}
            rentAmount={tenant.rentAmount}
            paidOn={tenant.paidOn}
            onDelete={handlePopup}
            onViewDetails={handleViewDetails}
          />
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <EmptyStateScreen
            image={require("@/assets/images/tenant/NoRentPayment.png")}
            title="No tenants found!"
            subtitle="There are not tenants currently"
          />
        </View>
      )}
      {isModalOpen && (
        <CustomModal
          title="Delete Tenant"
          description="Are you sure you want to delete the Tenant?"
          confirmText="Delete"
          onConfirm={handleDelete}
          onCancel={() => setIsModalOpen(false)}
          visible={isModalOpen}
        />
      )}
    </ScrollView>
  );
};

export default Tenant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollViewContent: {
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100%"
  },
});
