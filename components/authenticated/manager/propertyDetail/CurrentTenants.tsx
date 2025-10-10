import { getTenantsOfProperty } from "@/api/manager/property";
import CurrentTenantsSkeleton from "@/components/authenticated/manager/skeletons/PropertyDetailSkeletons/CurrentTenantsSkeleton";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Avatar, Card, Chip } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Tenant {
  name: string;
  email: string;
  photo: string | null;
  rent: number | null;
}

interface CurrentTenantsProps {
  propertyId: string;
}

const CurrentTenants = ({ propertyId }: CurrentTenantsProps) => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const loadTenants = async () => {
        if (!propertyId) return;
        setIsLoading(true);
        try {
          const res = await getTenantsOfProperty(propertyId);
          if (!isCancelled) {
            const tenantData = (res.data || []).map((tenant) => ({
              name: tenant.tenantName,
              email: tenant.email,
              photo: tenant.photo,
              rent: tenant.totalMonthlyRent,
            }));
            setTenants(tenantData);
          }
        } catch (error) {
          console.error("Failed to load tenants:", error);
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };
      loadTenants();
      return () => {
        isCancelled = true;
      };
    }, [propertyId])
  );

  if (isLoading) {
    return <CurrentTenantsSkeleton />;
  }

  return (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <Text style={styles.sectionTitle}>Current Tenants</Text>
        {tenants.length > 0 ? (
          <View style={styles.tenantsContainer}>
            {tenants.map((tenant, index) => (
              <View key={index} style={styles.tenantRow}>
                <View style={styles.tenantInfo}>
                  <Avatar.Image
                    size={scale(40)}
                    source={
                      tenant.photo
                        ? { uri: tenant.photo }
                        : require("@/assets/images/profile.png")
                    }
                    style={styles.tenantAvatar}
                  />
                  <View style={styles.tenantDetails}>
                    <Text style={styles.tenantNameText}>{tenant.name}</Text>
                    <Text style={styles.tenantEmail}>{tenant.email}</Text>
                    <Text style={styles.tenantEmail}>
                      Rent:{" "}
                      <Text style={styles.tenantRentText}>
                        {tenant.rent ? `$${tenant.rent}/month` : "N/A"}
                      </Text>
                    </Text>
                  </View>
                </View>
                <Chip
                  style={[{ backgroundColor: "#d4edda" }]}
                  textStyle={[styles.chipText, { color: "#28a745" }]}
                  compact
                >
                  Current
                </Chip>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.noItemsText}>No tenants in this property.</Text>
        )}
      </Card.Content>
    </Card>
  );
};
export default CurrentTenants;
const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  cardContent: {
    padding: scale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(16),
  },
  tenantsContainer: {
    gap: verticalScale(12),
  },
  tenantRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(5),
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  tenantInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  tenantAvatar: {
    marginRight: scale(12),
  },
  tenantDetails: {
    flex: 1,
  },
  tenantNameText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#1a1a1a",
  },
  tenantEmail: {
    fontSize: moderateScale(12),
    color: "#666666",
  },
  tenantRentText: {
    fontWeight: "600",
    color: "#1a1a1a",
  },
  chipText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
  },
  noItemsText: {
    fontSize: moderateScale(14),
    color: "#666666",
    textAlign: "center",
    marginTop: verticalScale(20),
    fontStyle: "italic",
  },
});
