import { getTenants } from "@/api/manager/tenant";
import TenantCard from "@/components/authenticated/manager/TenantCard";
import CustomModal from "@/components/ui/CustomModal";
import { theme } from "@/styles/theme";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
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

  // Function to load tenants (simulate API call)
  const loadTenants = async (): Promise<TenantData[]> => {
    try {
      // HIGH RISK -> UPDATE THE ADDRESS AND UNIT NAME NAD TENANT ID ON THIS
      setIsLoading(true);
      const res = await getTenants();
      return res.data.map((item) => ({
        tenantName: item.tenantName,
        unitName: item.propertyName,
        propertyAddress: "Shivamogga Temple",
        leaseStartDate: new Date(item.rentStart),
        leaseEndDate: new Date(item.rentEnd),
        paidOn: item.lastPaidOn ? new Date(item.lastPaidOn) : null,
        rentAmount: item.rentAmount,
        image: null,
        tenantId: item.apartmentId,
      }));
    } catch {
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  // Load tenants on component mount
  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const data = await loadTenants();
        setTenants(data);
      } catch (error) {
        console.error("Error loading tenants:", error);
        // Handle error (show toast, etc.)
      }
    };

    fetchTenants();
  }, []);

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

  const handleEdit = (tenantId: string) => {
    console.log("Edit tenant:", tenantId);
    // TODO: Navigate to edit tenant screen
    router.push({
      pathname: "/(authenticated)/manager/addTenant",
      params: { tenantId: tenantId },
    });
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
    console.log("View details:", tenantId);
    // TODO: Navigate to tenant details screen
    // Example: navigation.navigate('TenantDetails', { tenantId });
  };

  if (isloading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={theme.colors.primary} size={"large"} />
      </View>
    );
  }
  return (
    <View style={styles.container}>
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
        {tenants.map((tenant) => (
          <TenantCard
            key={tenant.tenantId}
            tenantId={tenant.tenantId}
            image={tenant.image}
            tenantName={tenant.tenantName}
            unitName={tenant.unitName}
            propertyAddress={tenant.propertyAddress}
            leaseStartDate={tenant.leaseStartDate}
            leaseEndDate={tenant.leaseEndDate}
            rentAmount={tenant.rentAmount}
            paidOn={tenant.paidOn}
            onEdit={() => handleEdit(tenant.tenantId)}
            onDelete={handlePopup}
            onViewDetails={handleViewDetails}
          />
        ))}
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
    </View>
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
});
