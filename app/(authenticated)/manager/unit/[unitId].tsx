import { GetUnitDetailsResponse } from "@/api/manager/types";
import { deleteTenantFromUnitId, getUnitDetails } from "@/api/manager/unit";
import { UnitData } from "@/api/types";
import UnitDetailsSkeleton from "@/components/authenticated/manager/skeletons/UnitDetailsSkeleton";
import ImageCarousel from "@/components/authenticated/shared/ImageCarousel";
import CustomModal from "@/components/ui/CustomModal";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Chip, Divider, Icon, Text } from "react-native-paper";
import { moderateScale, verticalScale } from "react-native-size-matters";

const UnitDetails: React.FC = () => {
  const { unitId } = useLocalSearchParams<{ unitId: string }>();
  const [unitDetails, setUnitDetails] = useState<UnitData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      const fetchUnitDetails = async () => {
        if (!unitId) return;

        try {
          setLoading(true);
          setError(null);
          const response: GetUnitDetailsResponse = await getUnitDetails(unitId);
          const data = response.data;
          if (response.success) {
            setUnitDetails(data);
          } else {
            setError(response.message || "Failed to fetch unit details");
          }
        } catch (err) {
          setError("An error occurred while fetching unit details");
          console.error("Error fetching unit details:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchUnitDetails();
    }, [unitId])
  );

  const handleEditUnit = () => {
    router.push({
      pathname: "/(authenticated)/manager/addUnit/[[...params]]",
      params: { unitId: unitId },
    });
  };

  const handleEditTenant = () => {
    router.push({
      pathname: "/(authenticated)/manager/addTenant",
      params: { tenantId: unitDetails?.connectionId },
    });
  };

  const handleDeleteTenant = async () => {
    try {
      await deleteTenantFromUnitId(unitId);
      ToastHelper.success({
        title: "Successfully deleted teanant",
      });
      // Refetch details after deletion
      if (!unitId) return;
      try {
        setLoading(true);
        const response: GetUnitDetailsResponse = await getUnitDetails(unitId);
        if (response.success) {
          setUnitDetails(response.data);
        } else {
          setError(response.message || "Failed to refetch unit details");
        }
      } finally {
        setLoading(false);
      }
    } catch {
      ToastHelper.error({
        title: "Failed to delete tenant!",
      });
    } finally {
      setIsModalOpen(false);
    }
  };

  const handleAddTenant = () => {
    router.push({
      pathname: "/(authenticated)/manager/addTenant",
    });
  };

  if (loading) {
    return <UnitDetailsSkeleton />;
  }

  if (error || !unitDetails) {
    return (
      <View style={styles.errorContainer}>
        <Icon source="alert-circle" size={48} color={theme.colors.error} />
        <Text variant="titleMedium" style={styles.errorText}>
          {error || "Unit not found"}
        </Text>
        <Button
          mode="contained"
          onPress={() => router.replace(`/manager/unit/${unitId}`)}
        >
          Retry
        </Button>
      </View>
    );
  }

  const isOccupied = unitDetails.occupancyStatus === "OCCUPIED";
  const tenantPresent = isOccupied && unitDetails.tenantName;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content style={styles.headerContent}>
          <Text variant="headlineMedium" style={styles.unitTitle}>
            Unit {unitDetails.unitNumber}
          </Text>
          <View style={styles.statusRow}>
            <Chip
              icon={() => {
                if (isOccupied) {
                  return (
                    <MaterialCommunityIcons
                      name="account"
                      color={theme.colors.success}
                    />
                  );
                }
                return (
                  <MaterialCommunityIcons
                    name="home-outline"
                    color={theme.colors.warning}
                  />
                );
              }}
              mode="flat"
              compact
              style={[
                {
                  backgroundColor: isOccupied
                    ? theme.colors.successBackground
                    : theme.colors.warningBackground,
                },
              ]}
              textStyle={{
                color: isOccupied ? theme.colors.success : theme.colors.warning,
                fontSize: moderateScale(12),
                fontWeight: "600",
              }}
            >
              {unitDetails.occupancyStatus}
            </Chip>
            <Chip
              icon="home"
              mode="flat"
              compact
              style={styles.typeChip}
              textStyle={{
                color: theme.colors.primary,
                fontSize: moderateScale(12),
                fontWeight: "600",
              }}
            >
              {unitDetails.unitType}
            </Chip>
          </View>

          {unitDetails.imageUrls && unitDetails?.imageUrls.length > 0 && (
            <View style={styles.imageSection}>
              <ImageCarousel images={unitDetails.imageUrls} />
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Unit Details Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Unit Details
          </Text>
          <Divider style={styles.divider} />

          <View style={styles.detailsGrid}>
            <DetailRow label="Floor" value={`${unitDetails.floor}`} />
            <DetailRow label="Bedrooms" value={`${unitDetails.bedrooms}`} />
            <DetailRow label="Bathrooms" value={`${unitDetails.bathrooms}`} />
            <DetailRow
              label="Square Footage"
              value={`${unitDetails.squareFootage} sq ft`}
            />
            <DetailRow label="Balcony" value={unitDetails.balcony} />
            <DetailRow
              label="Furnished"
              value={unitDetails.furnished.replace("_", " ")}
            />
            <DetailRow
              label="Utility Meter"
              value={unitDetails.utilityMeterNumbers}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Financial Details Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Financial Details
          </Text>
          <Divider style={styles.divider} />

          <View style={styles.detailsGrid}>
            <DetailRow
              label="Base Monthly Rent"
              value={`$${unitDetails.baseRent.toLocaleString()}`}
              valueStyle={styles.priceText}
            />
            <DetailRow
              label="Currently Monthly Rent"
              value={
                unitDetails.currentRent
                  ? `$${unitDetails.currentRent.toLocaleString()}`
                  : null
              }
              valueStyle={styles.currentPriceText}
            />
            <DetailRow
              label="Base Security Deposit"
              value={`$${unitDetails.baseSecurityDeposit.toLocaleString()}`}
              valueStyle={styles.priceText}
            />
            <DetailRow
              label="Current Security Deposit"
              value={
                unitDetails.currentSecurityDeposit
                  ? `$${unitDetails.currentSecurityDeposit.toLocaleString()}`
                  : null
              }
              valueStyle={styles.currentPriceText}
            />
            <DetailRow
              label="Maintenance Charges"
              value={
                unitDetails.maintenanceCharges
                  ? `$${unitDetails.maintenanceCharges.toLocaleString()}`
                  : null
              }
              valueStyle={styles.priceText}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Tenant Information Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Tenant Information
          </Text>
          <Divider style={styles.divider} />

          {tenantPresent ? (
            <>
              <View style={styles.detailsGrid}>
                <DetailRow label="Name" value={unitDetails.tenantName!} />
                <DetailRow
                  label="Email"
                  value={unitDetails.tenantEmail || "Not provided"}
                />
                <DetailRow
                  label="Phone"
                  value={unitDetails.tenantPhone || "Not provided"}
                />
              </View>
              <View style={styles.tenantActionsContainer}>
                <Button
                  mode="outlined"
                  icon="account-edit"
                  style={styles.tenantActionButton}
                  onPress={handleEditTenant}
                >
                  Edit Tenant
                </Button>
                <Button
                  mode="outlined"
                  icon="delete"
                  style={styles.tenantActionButton}
                  textColor={theme.colors.error}
                  onPress={() => {
                    setIsModalOpen(true);
                  }}
                >
                  Delete Tenant
                </Button>
              </View>
            </>
          ) : (
            <View style={styles.emptyTenant}>
              <Icon
                source="account-off"
                size={moderateScale(40)}
                color={theme.colors.secondaryTextColor}
              />
              <Text variant="bodyMedium" style={styles.emptyTenantText}>
                No tenant assigned to this unit
              </Text>
              <Button
                mode="contained"
                icon="account-plus"
                style={styles.addTenantButton}
                buttonColor={theme.colors.success}
                onPress={handleAddTenant}
              >
                Add Tenant
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Edit Unit button always shown */}
      <View style={styles.editUnitContainer}>
        <Button
          mode="contained"
          icon="pencil"
          contentStyle={styles.actionButton}
          onPress={handleEditUnit}
        >
          Edit Unit
        </Button>
      </View>
      {isModalOpen && (
        <CustomModal
          title="Delete Tenant"
          description="Are you sure you want to delete the tenant?"
          confirmText="Delete"
          onConfirm={handleDeleteTenant}
          onCancel={() => setIsModalOpen(false)}
          visible={isModalOpen}
        />
      )}
    </ScrollView>
  );
};

// Helper component for detail rows
interface DetailRowProps {
  label: string;
  value: string | null;
  valueStyle?: any;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, valueStyle }) => (
  <View style={styles.detailRow}>
    <Text variant="bodyMedium" style={styles.detailLabel}>
      {label}
    </Text>
    <Text variant="bodyMedium" style={[styles.detailValue, valueStyle]}>
      {value ? value : "N/A"}
    </Text>
  </View>
);

export default UnitDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: moderateScale(16),
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: moderateScale(20),
    backgroundColor: theme.colors.background,
  },
  errorText: {
    color: theme.colors.error,
    marginVertical: verticalScale(16),
    textAlign: "center",
  },
  headerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(10),
    marginBottom: verticalScale(30),
    elevation: 0,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    paddingVertical: verticalScale(24),
    paddingHorizontal: moderateScale(20),
  },
  unitTitle: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
    marginBottom: verticalScale(16),
    fontSize: moderateScale(28),
  },
  imageSection: {
    marginVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    overflow: "hidden",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
  },
  typeChip: {
    backgroundColor: theme.colors.secondaryBackground,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(10),
    marginBottom: verticalScale(30),
    elevation: 0,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionTitle: {
    color: theme.colors.primaryTextColor,
    fontWeight: "600",
    marginBottom: verticalScale(12),
    fontSize: moderateScale(18),
  },
  divider: {
    backgroundColor: theme.colors.secondaryBackground,
    marginBottom: verticalScale(16),
    height: 1,
  },
  detailsGrid: {
    gap: verticalScale(16),
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: verticalScale(20),
  },
  detailLabel: {
    color: theme.colors.secondaryTextColor,
    flex: 1,
    fontSize: moderateScale(14),
  },
  detailValue: {
    color: theme.colors.primaryTextColor,
    fontWeight: "500",
    flex: 1,
    textAlign: "right",
    fontSize: moderateScale(14),
  },
  priceText: {
    color: theme.colors.success,
    fontWeight: "600",
  },
  currentPriceText: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
  },
  emptyTenant: {
    alignItems: "center",
    paddingVertical: verticalScale(24),
    gap: verticalScale(8),
  },
  emptyTenantText: {
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    fontSize: moderateScale(14),
    marginBottom: verticalScale(12),
  },
  addTenantButton: {
    borderRadius: moderateScale(24),
    marginTop: verticalScale(12),
    minWidth: "60%",
    alignSelf: "center",
  },
  tenantActionsContainer: {
    flexDirection: "row",
    gap: moderateScale(12),
    marginTop: verticalScale(20),
    marginBottom: verticalScale(10),
  },
  tenantActionButton: {
    flex: 1,
    borderRadius: moderateScale(25),
    minWidth: moderateScale(120),
    alignSelf: "center",
  },
  editUnitContainer: {
    marginBottom: verticalScale(30),
  },
  actionButton: {
    borderRadius: moderateScale(25),
    paddingVertical: verticalScale(4),
    minWidth: "100%",
  },
});
