import TenantCard from "@/components/authenticated/manager/TenantCard";
import { useEffect, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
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

  // Function to load tenants (simulate API call)
  const loadTenants = async (): Promise<TenantData[]> => {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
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
    // Example: navigation.navigate('EditTenant', { tenantId });
  };

  const handleDelete = (tenantId: string) => {
    console.log("Delete tenant:", tenantId);
    // TODO: Show confirmation modal before deleting
    setTenants((prev) => prev.filter((tenant) => tenant.tenantId !== tenantId));
  };

  const handleViewDetails = (tenantId: string) => {
    console.log("View details:", tenantId);
    // TODO: Navigate to tenant details screen
    // Example: navigation.navigate('TenantDetails', { tenantId });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2F61D5" // iOS spinner color
            colors={["#2F61D5"]} // Android spinner colors
            progressBackgroundColor="#FFFFFF" // Android background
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
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewDetails={handleViewDetails}
          />
        ))}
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
