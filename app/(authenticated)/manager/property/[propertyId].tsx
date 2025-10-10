import { deleteProperty } from "@/api/manager/property";
import CurrentTenants from "@/components/authenticated/manager/propertyDetail/CurrentTenants";
import PropertyOverview from "@/components/authenticated/manager/propertyDetail/PropertyOverview";
import RecentMaintenance from "@/components/authenticated/manager/propertyDetail/RecentMaintenance";
import UnitsOfProperty from "@/components/authenticated/manager/propertyDetail/UnitsOfProperty";
import CustomModal from "@/components/ui/CustomModal";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Button } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const PropertyDetails = () => {
  const { propertyId } = useLocalSearchParams<{ propertyId: string }>();
  const [propertyModalOpen, setIsPropertyModalOpen] = useState(false);

  const handlePropertyDelete = async () => {
    try {
      const response = await deleteProperty(propertyId);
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

  const handleEditProperty = () => {
    router.push({
      pathname: "/(authenticated)/manager/editProperty/[propertyId]",
      params: { propertyId },
    });
  };
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <PropertyOverview propertyId={propertyId as string} />
      <CurrentTenants propertyId={propertyId as string} />
      <RecentMaintenance propertyId={propertyId as string} />
      <UnitsOfProperty propertyId={propertyId as string} />
      <View style={styles.propertyActions}>
        <Button
          icon="pencil"
          mode="outlined"
          style={styles.editPropertyButton}
          labelStyle={styles.editPropertyLabel}
          uppercase={false}
          onPress={handleEditProperty}
        >
          Edit Property
        </Button>
        <Button
          mode="contained"
          onPress={() => setIsPropertyModalOpen(true)}
          style={styles.deletePropertyButton}
          labelStyle={styles.deletePropertyLabel}
          uppercase={false}
        >
          Delete Property
        </Button>
      </View>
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
  propertyActions: {
    marginTop: verticalScale(12),
    paddingHorizontal: moderateScale(12),
    gap: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(6),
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
  deletePropertyButton: {
    backgroundColor: "#FFEBEB",
    borderColor: theme.colors.error,
    borderWidth: 1,
    borderRadius: moderateScale(12),
    flex: 1,
  },
  deletePropertyLabel: {
    color: theme.colors.error,
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
});
