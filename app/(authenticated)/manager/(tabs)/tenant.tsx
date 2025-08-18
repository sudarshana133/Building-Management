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
  image: string | number;
  tenantName: string;
  unitName: string;
  propertyAddress: string;
  leaseStartDate: Date;
  leaseEndDate: Date;
  rentAmount: number;
  paidOn?: Date;
}

const Tenant = () => {
  const [tenants, setTenants] = useState<TenantData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [isloading, setIsLoading] = useState(false);

  // Function to load tenants (simulate API call)
  const loadTenants = async (): Promise<TenantData[]> => {
    setIsLoading(true);
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoading(false);
        resolve([
          {
            tenantId: "1",
            image: require("../../../../assets/images/profile.png"), // Update path as needed
            tenantName: "Carol White",
            unitName: "Apt 4B",
            propertyAddress: "Oak Street",
            leaseStartDate: new Date("2023-01-01"),
            leaseEndDate: new Date("2026-12-31"),
            rentAmount: 1200,
            paidOn: new Date("2025-01-15"),
          },
          {
            tenantId: "2",
            image: require("@/assets/images/dummy/avatar.png"), // Update path as needed
            tenantName: "John Smith",
            unitName: "Apt 2A",
            propertyAddress: "Pine Avenue",
            leaseStartDate: new Date("2024-03-01"),
            leaseEndDate: new Date("2025-02-28"),
            rentAmount: 1500,
            paidOn: new Date("2025-01-10"),
          },
          {
            tenantId: "3",
            image: require("../../../../assets/images/profile.png"), // Update path as needed
            tenantName: "Sarah Johnson",
            unitName: "Unit 15",
            propertyAddress: "Maple Drive",
            leaseStartDate: new Date("2024-06-01"),
            leaseEndDate: new Date("2025-05-31"),
            rentAmount: 950,
            paidOn: new Date("2025-01-12"),
          },
          {
            tenantId: "4",
            image: require("../../../../assets/images/profile.png"), // Update path as needed
            tenantName: "Michael Brown",
            unitName: "Suite 301",
            propertyAddress: "Elm Boulevard",
            leaseStartDate: new Date("2024-01-15"),
            leaseEndDate: new Date("2024-12-31"),
            rentAmount: 1800,
            paidOn: new Date("2025-01-08"),
          },
          {
            tenantId: "5",
            image: require("../../../../assets/images/profile.png"), // Update path as needed
            tenantName: "Emma Davis",
            unitName: "Apt 7C",
            propertyAddress: "Birch Lane",
            leaseStartDate: new Date("2024-09-01"),
            leaseEndDate: new Date("2025-08-31"),
            rentAmount: 1350,
            paidOn: new Date("2025-01-14"),
          },
        ]);
      }, 1500); // 1.5 second delay to simulate network request
    });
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
