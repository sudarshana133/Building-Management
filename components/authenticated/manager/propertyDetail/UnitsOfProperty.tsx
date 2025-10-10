import { getUnitsUnderProperty } from "@/api/manager/property";
import { deleteUnit } from "@/api/manager/unit";
import UnitsOfPropertySkeleton from "@/components/authenticated/manager/skeletons/PropertyDetailSkeletons/UnitsOfPropertySkeleton";
import CustomModal from "@/components/ui/CustomModal";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { getOccupancyBackgroundColor, getOccupancyColor } from "@/utils/status";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Card, Chip } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Unit {
  unitId: string;
  unitName: string;
  tenantName: string | null;
  occupancyStatus: string;
  rentAmount: number;
}

interface UnitsOfPropertyProps {
  propertyId: string;
}

const UnitsOfProperty = ({ propertyId }: UnitsOfPropertyProps) => {
  const [units, setUnits] = useState<Unit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);

  const loadUnits = useCallback(async () => {
    if (!propertyId) return;
    setIsLoading(true);
    try {
      const res = await getUnitsUnderProperty(propertyId);
      const unitData = res.data.map((unit) => ({
        unitId: unit.id,
        unitName: unit.unitNumber,
        tenantName: unit.tenantName,
        occupancyStatus: unit.occupancyStatus,
        rentAmount: unit.baseRent,
      }));
      setUnits(unitData);
    } catch (error) {
      console.error("Failed to load units:", error);
    } finally {
      setIsLoading(false);
    }
  }, [propertyId]);

  useFocusEffect(
    useCallback(() => {
      loadUnits();
    }, [loadUnits])
  );

  const handleViewDetails = (unitId: string) => {
    router.push({
      pathname: "/(authenticated)/manager/unit/[unitId]",
      params: { unitId },
    });
  };

  const handleDelete = async () => {
    if (!selectedUnitId) return;
    try {
      const response = await deleteUnit(selectedUnitId);
      if (response.success) {
        setUnits((prev) =>
          prev.filter((unit) => unit.unitId !== selectedUnitId)
        );
        ToastHelper.success({ title: "Unit deleted successfully" });
      }
    } catch {
      ToastHelper.error({ title: "Failed to delete unit" });
    } finally {
      setIsModalOpen(false);
      setSelectedUnitId(null);
    }
  };

  if (isLoading) {
    return <UnitsOfPropertySkeleton />;
  }

  return (
    <>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.sectionTitle}>Unit Status</Text>
          {units.length > 0 ? (
            <View style={styles.unitsContainer}>
              {units.map((unit, idx) => (
                <View key={idx} style={styles.unitRow}>
                  <View style={styles.unitInfo}>
                    <View style={styles.unitHeader}>
                      <View style={styles.unitIndicator} />
                      <View style={styles.unitDetails}>
                        <Text style={styles.unitName}>{unit.unitName}</Text>
                        <Text style={styles.tenantName}>
                          {unit.tenantName || "N/A"}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.unitRight}>
                      <Chip
                        style={{
                          backgroundColor: getOccupancyBackgroundColor(
                            unit.occupancyStatus
                          ),
                        }}
                        textStyle={[
                          styles.chipText,
                          { color: getOccupancyColor(unit.occupancyStatus) },
                        ]}
                        compact
                      >
                        {unit.occupancyStatus === "OCCUPIED"
                          ? "Occupied"
                          : unit.occupancyStatus === "MAINTENANCE"
                          ? "Maintenance"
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
                      onPress={() => handleViewDetails(unit.unitId)}
                    >
                      View Details
                    </Button>
                    <Button
                      mode="contained"
                      style={[styles.unitActionButton, styles.deleteUnitButton]}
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
              ))}
            </View>
          ) : (
            <View style={styles.noUnitsContainer}>
              <Text style={styles.noItemsText}>No units found</Text>
              <Button
                mode="contained"
                style={{ maxWidth: "40%" }}
                onPress={() => {
                  router.push({
                    pathname: "/(authenticated)/manager/addUnit/[[...params]]",
                    params: { propertyId },
                  });
                }}
              >
                Add Unit
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>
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
    </>
  );
};
export default UnitsOfProperty;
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
  noItemsText: {
    fontSize: moderateScale(14),
    color: "#666666",
    textAlign: "center",
    fontStyle: "italic",
  },
  noUnitsContainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: scale(12),
    paddingVertical: verticalScale(20),
  },
  unitCardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingTop: verticalScale(8),
    paddingBottom: 0,
    marginRight: -scale(8),
    gap: scale(10),
  },
  unitActionButton: {
    borderRadius: moderateScale(16),
    minWidth: scale(110),
    elevation: 0,
    borderWidth: 1,
    borderColor: "#E8E9EB",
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
});
