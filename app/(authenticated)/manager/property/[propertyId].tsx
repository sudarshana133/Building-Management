import {
  deleteProperty,
  getPropertyDetail,
  getRecentMaintenceOfProperty,
  getTenantsOfProperty,
  getUnitsUnderProperty,
} from "@/api/manager/property";
import { deleteUnit } from "@/api/manager/unit";
import PropertyDetailsSkeleton from "@/components/authenticated/manager/skeletons/PropertyDetailSkeleton";
import ImageCarousel from "@/components/authenticated/shared/ImageCarousel";
import CustomModal from "@/components/ui/CustomModal";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { dateFormatFromString } from "@/utils/date-format";
import {
  getOccupancyBackgroundColor,
  getOccupancyColor,
  getStatusColor,
  getStatusIcon,
} from "@/utils/status";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Avatar, Button, Card, Chip } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface PropertyDetail {
  propertyName: string;
  propertyAddress: string;
  totalUnit: number;
  occupied: number;
  vacant: number;
  propertyImages: string[] | null;
  tenants: {
    name: string;
    email: string;
    photo: string | null;
    rent: number | null;
  }[];
  maintenanceRequests: {
    title: string;
    apartmentUnitNumber: string;
    createdAt: string;
    status: STATUS;
    id: string;
  }[];
  units: {
    unitId: string;
    unitName: string;
    tenantName: string | null;
    occupancyStatus: string;
    rentAmount: number;
  }[];
}
const PropertyDetails = () => {
  const { propertyId } = useLocalSearchParams<{ propertyId: string }>();
  const [propertyDetails, setPropertyDetails] = useState<PropertyDetail | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [propertyModalOpen, setIsPropertyModalOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;

      const loadPropertyDetails = async () => {
        try {
          setIsLoading(true);
          const [propertyRes, unitRes, tenantRes, maintenanceRes] =
            await Promise.all([
              getPropertyDetail(propertyId as string),
              getUnitsUnderProperty(propertyId as string),
              getTenantsOfProperty(propertyId as string),
              getRecentMaintenceOfProperty(propertyId as string),
            ]);
          if (!isCancelled) {
            const propertyData = propertyRes.data;
            const unitData = unitRes.data;
            setPropertyDetails({
              propertyName: propertyData.name,
              propertyAddress: propertyData.address,
              totalUnit: propertyData.totalUnits,
              occupied: propertyData.occupiedUnits,
              vacant: propertyData.vacantUnits,
              propertyImages: propertyData.imageUrls,
              maintenanceRequests: (maintenanceRes.data || []).map(
                (maintenance) => ({
                  title: maintenance.title,
                  apartmentUnitNumber: maintenance.apartmentUnitNumber,
                  createdAt: maintenance.createdAt,
                  status: maintenance.status,
                  id: maintenance.id,
                })
              ),
              tenants: (tenantRes.data || []).map((tenant) => ({
                name: tenant.tenantName,
                email: tenant.email,
                photo: tenant.photo,
                rent: tenant.totalMonthlyRent,
              })),
              units: unitData.map((unit) => ({
                unitId: unit.id,
                unitName: unit.unitNumber,
                tenantName: unit.tenantName,
                occupancyStatus: unit.occupancyStatus,
                rentAmount: unit.rent,
              })),
            });
          }
        } catch (error) {
          console.log(error);
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };

      loadPropertyDetails();

      return () => {
        isCancelled = true;
      };
    }, [propertyId])
  );

  const handleViewDetails = async (unitId: string) => {
    router.push({
      pathname: "/(authenticated)/manager/unit/[unitId]",
      params: { unitId },
    });
  };
  const handleDelete = async () => {
    try {
      if (selectedUnitId) {
        const response = await deleteUnit(selectedUnitId);
        if (response.success) {
          setPropertyDetails((prev) => {
            if (prev) {
              const updatedUnits = prev.units.filter(
                (unit) => unit.unitId !== selectedUnitId
              );
              return {
                ...prev,
                units: updatedUnits,
              };
            }
            return prev;
          });
          ToastHelper.success({
            title: "Unit deleted successfully",
          });
        }
      }
    } catch {
      ToastHelper.error({
        title: "Failed to delete unit",
      });
    } finally {
      setIsModalOpen(false);
    }
  };

  const handlePropertyDelete = async () => {
    try {
      const response = await deleteProperty(propertyId as string);
      if (response.success) {
        ToastHelper.success({
          title: "Property deleted successfully",
        });
        router.back();
      }
    } catch {
      ToastHelper.error({
        title: "Failed to delete property",
      });
    }
  };

  const handleEditProperty = (propertyId: string) => {
    router.push({
      pathname: "/(authenticated)/manager/editProperty/[propertyId]",
      params: { propertyId },
    });
  };

  if (isLoading) {
    return <PropertyDetailsSkeleton />;
  }
  if (!propertyDetails) {
    return null;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Property Overview Card */}
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          {propertyDetails.propertyImages &&
            propertyDetails.propertyImages.length > 0 && (
              <View style={styles.imageSection}>
                <ImageCarousel images={propertyDetails.propertyImages} />
              </View>
            )}

          <Text style={styles.propertyName}>
            {propertyDetails.propertyName}
          </Text>
          <View style={styles.propertyAddress}>
            <MaterialIcons
              name={"location-on"}
              size={scale(16)}
              color={theme.colors.secondaryTextColor}
            />
            <Text>{propertyDetails.propertyAddress}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Units</Text>
              <Text style={styles.statNumber}>{propertyDetails.totalUnit}</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Occupied</Text>
              <Text style={[styles.statNumber, styles.occupiedNumber]}>
                {propertyDetails.occupied}
              </Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Vacant</Text>
              <Text style={[styles.statNumber, styles.vacantNumber]}>
                {propertyDetails.vacant}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* TODO -> Financial Overview */}
      {/* Placeholder for Financial Overview Card */}

      {/* TODO -> Current Tenants */}
      {/* Placeholder for Current Tenants Card */}
      <Card style={[styles.card, { marginBottom: verticalScale(12) }]}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.sectionTitle}>Current Tenants</Text>
          {propertyDetails.tenants.length > 0 ? (
            <View style={styles.tenantsContainer}>
              {propertyDetails.tenants.map((tenant, index) => (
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
                    style={[
                      {
                        backgroundColor: "#d4edda",
                      },
                    ]}
                    textStyle={[styles.chipText, { color: "#28a745" }]}
                    compact
                  >
                    Current
                  </Chip>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noUnitsText}>No tenants in this property.</Text>
          )}
        </Card.Content>
      </Card>

      {/* TODO -> RECENT MAINTENANCE CARD */}
      {/* Placeholder for Recent Maintenance Card */}
      <Card style={[styles.card, { marginBottom: verticalScale(12) }]}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.sectionTitle}>Recent Maintenance</Text>
          {propertyDetails.maintenanceRequests.length > 0 ? (
            <View style={styles.maintenanceContainer}>
              {propertyDetails.maintenanceRequests.map((request, index) => (
                <View key={index} style={styles.maintenanceRow}>
                  <View style={styles.maintenanceIconContainer}>
                    <View
                      style={[
                        styles.maintenanceIcon,
                        { backgroundColor: getStatusColor(request.status) },
                      ]}
                    >
                      <Ionicons
                        name={getStatusIcon(request.status)}
                        size={scale(16)}
                        color="white"
                      />
                    </View>
                  </View>
                  <View style={styles.maintenanceDetails}>
                    <Text style={styles.maintenanceTitle} numberOfLines={1}>
                      {request.title}
                    </Text>
                    <Text style={styles.maintenanceUnit}>
                      Unit {request.apartmentUnitNumber} •{" "}
                      {dateFormatFromString(request.createdAt)}
                    </Text>
                    <Chip
                      mode="flat"
                      textStyle={[
                        styles.statusText,
                        { color: getStatusColor(request.status) },
                      ]}
                      style={[
                        styles.statusChip,
                        {
                          backgroundColor: `${getStatusColor(
                            request.status
                          )}20`,
                        },
                      ]}
                    >
                      {request.status.replace("_", " ")}
                    </Chip>
                  </View>
                  <View style={styles.maintenanceRight}>
                    <Button
                      icon="chevron-right"
                      contentStyle={{ flexDirection: "row-reverse" }}
                      onPress={() =>
                        router.push(
                          `/(authenticated)/manager/maintenance/${request.id}`
                        )
                      }
                    >
                      View
                    </Button>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noUnitsText}>
              No recent maintenance requests.
            </Text>
          )}
        </Card.Content>
      </Card>

      {/* Unit Status Card */}
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.sectionTitle}>Unit Status</Text>
          {propertyDetails.units.length > 0 ? (
            <View style={styles.unitsContainer}>
              {propertyDetails.units.map((unit, idx) => {
                return (
                  <View key={idx} style={styles.unitRow}>
                    <View style={styles.unitInfo}>
                      <View style={styles.unitHeader}>
                        <View style={styles.unitIndicator} />
                        <View style={styles.unitDetails}>
                          <Text style={styles.unitName}>{unit.unitName}</Text>
                          <Text style={styles.tenantName}>
                            {unit.tenantName ? unit.tenantName : "N/A"}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.unitRight}>
                        <Chip
                          style={[
                            {
                              backgroundColor: getOccupancyBackgroundColor(
                                unit.occupancyStatus
                              ),
                            },
                          ]}
                          textStyle={[
                            styles.chipText,
                            { color: getOccupancyColor(unit.occupancyStatus) },
                          ]}
                          compact
                        >
                          {unit.occupancyStatus === "OCCUPIED"
                            ? "Occupied"
                            : unit.occupancyStatus === "UNDER-MAINTENANCE"
                            ? "Under Maintenance"
                            : "Vacant"}
                        </Chip>
                        {unit.rentAmount && (
                          <Text style={styles.rentAmount}>
                            ${unit.rentAmount}
                          </Text>
                        )}
                      </View>
                    </View>
                    <Card.Actions style={styles.unitCardActions}>
                      <Button
                        mode="outlined"
                        style={styles.unitActionButton}
                        labelStyle={styles.unitActionLabel}
                        uppercase={false}
                        compact
                        onPress={() => {
                          handleViewDetails(unit.unitId);
                        }}
                      >
                        View Details
                      </Button>
                      <Button
                        mode="contained"
                        style={[
                          styles.unitActionButton,
                          styles.deleteUnitButton,
                        ]}
                        labelStyle={[
                          styles.unitActionLabel,
                          styles.deleteUnitLabel,
                        ]}
                        uppercase={false}
                        compact
                        onPress={() => {
                          setSelectedUnitId(unit.unitId);
                          setIsModalOpen(true);
                        }}
                      >
                        Delete Unit
                      </Button>
                    </Card.Actions>
                  </View>
                );
              })}
            </View>
          ) : (
            <>
              <View
                style={{
                  flexDirection: "column",
                  alignItems: "center",
                  gap: scale(12),
                  paddingVertical: verticalScale(20),
                }}
              >
                <Text style={styles.noUnitsText}>No units found</Text>
                <Button
                  mode="contained"
                  style={{ maxWidth: "40%" }}
                  onPress={() => {
                    router.push({
                      pathname:
                        "/(authenticated)/manager/addUnit/[[...params]]",
                      params: { propertyId },
                    });
                  }}
                >
                  <Text>Add Unit</Text>
                </Button>
              </View>
            </>
          )}
        </Card.Content>
      </Card>
      <View style={styles.propertyActions}>
        <Button
          icon="pencil"
          mode="outlined"
          style={styles.editPropertyButton}
          labelStyle={styles.editPropertyLabel}
          uppercase={false}
          onPress={() => {
            handleEditProperty(propertyId);
          }}
        >
          Edit Property
        </Button>
        <Button
          mode="contained"
          onPress={() => {
            setIsPropertyModalOpen(true);
          }}
          style={styles.deletePropertyButton}
          labelStyle={styles.deletePropertyLabel}
          uppercase={false}
        >
          Delete Property
        </Button>
      </View>
      {isModalOpen && (
        <CustomModal
          title="Delete Unit"
          description="Are you sure you want to delete this unit?"
          confirmText="Delete"
          onConfirm={handleDelete}
          onCancel={() => setIsModalOpen(false)}
          visible={isModalOpen}
        />
      )}
      {propertyModalOpen && (
        <CustomModal
          title="Delete Property"
          description="Are you sure you want to delete this property?"
          confirmText="Delete"
          onConfirm={handlePropertyDelete}
          onCancel={() => setIsPropertyModalOpen(false)}
          visible={propertyModalOpen}
        />
      )}
    </ScrollView>
  );
};
export default PropertyDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    paddingVertical: scale(12),
    paddingBottom: verticalScale(32),
  },
  card: {
    marginHorizontal: scale(12),
    marginVertical: scale(6),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  cardContent: {
    padding: scale(16),
  },
  imageSection: {
    marginBottom: verticalScale(12),
    borderRadius: moderateScale(8),
    overflow: "hidden",
  },
  propertyName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: verticalScale(4),
  },
  propertyAddress: {
    fontSize: moderateScale(14),
    color: "#666666",
    marginBottom: verticalScale(16),
    lineHeight: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginTop: verticalScale(8),
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  statLabel: {
    fontSize: moderateScale(12),
    color: "#666666",
    marginBottom: verticalScale(4),
  },
  occupiedNumber: {
    color: "#28a745",
  },
  vacantNumber: {
    color: "#dc3545",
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
  maintenanceContainer: {
    gap: verticalScale(12),
  },
  maintenanceRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  maintenanceIconContainer: {
    marginRight: scale(12),
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  maintenanceIcon: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    justifyContent: "center",
    alignItems: "center",
  },
  maintenanceDetails: {
    flex: 1,
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  maintenanceTitle: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(2),
  },
  maintenanceUnit: {
    fontSize: moderateScale(12),
    color: "#666666",
  },
  maintenanceRight: {
    alignItems: "flex-end",
  },
  maintenanceViewButton: {
    color: theme.colors.primary,
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  maintenanceViewButtonContainer: {
    marginTop: verticalScale(4),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(16),
  },
  unitsContainer: {
    gap: verticalScale(8),
  },
  unitRow: {
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(8),
    padding: scale(12),
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  unitInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  unitHeader: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  unitIndicator: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: "#28a745",
    marginRight: scale(12),
  },
  unitDetails: {
    flex: 1,
  },
  unitName: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(2),
  },
  tenantName: {
    fontSize: moderateScale(14),
    color: "#666666",
  },
  unitRight: {
    alignItems: "flex-end",
    gap: verticalScale(4),
  },
  chipText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
  },
  rentAmount: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1a1a1a",
    marginRight: scale(8),
  },
  noUnitsText: {
    fontSize: moderateScale(14),
    color: "#666666",
    textAlign: "center",
    marginTop: verticalScale(20),
    fontStyle: "italic",
  },
  unitCardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingVertical: verticalScale(8),
    gap: scale(10),
  },

  unitActionButton: {
    borderRadius: moderateScale(16),
    minWidth: scale(110),
    elevation: 0,
    borderWidth: 1,
    borderColor: "#E8E9EB",
    marginLeft: scale(8),
  },

  unitActionLabel: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    color: theme.colors.primary,
    textTransform: "none",
  },

  deleteUnitButton: {
    backgroundColor: "#FFEBEB",
    borderColor: "#E94040",
  },

  deleteUnitLabel: {
    color: "#E94040",
  },
  deletePropertyButton: {
    backgroundColor: "#FFEBEB",
    borderColor: theme.colors.error,
    borderWidth: 1,
    borderRadius: moderateScale(12),
  },
  deletePropertyLabel: {
    color: theme.colors.error,
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  propertyActions: {
    marginTop: verticalScale(12),
    paddingHorizontal: moderateScale(12),
    gap: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
  },
  editPropertyButton: {
    flex: 1,
    borderRadius: moderateScale(12),
    borderColor: theme.colors.primary,
    borderWidth: 1,
    backgroundColor: theme.colors.background,
  },
  editPropertyLabel: {
    color: theme.colors.primary,
    fontSize: moderateScale(14),
    fontWeight: "600",
    textTransform: "none",
  },
});
