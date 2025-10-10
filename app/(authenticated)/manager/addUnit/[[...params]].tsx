import { getUnitDetails } from "@/api/manager/unit";
import UnitDetails from "@/components/non-authenticated/signup/manager/UnitDetails";
import { useUnitDetailStore } from "@/store/unitDetailForm";
import { theme } from "@/styles/theme";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { ActivityIndicator } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const RenderContent = () => {
  const { propertyId, unitId } = useLocalSearchParams<{
    propertyId?: string;
    unitId?: string;
  }>();
  const isEditUnit = !!unitId;
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const { setUnit, reset } = useUnitDetailStore();

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <Text style={styles.headerName}>
          {isEditUnit ? "Edit Tenant" : "Add Tenant"}
        </Text>
      ),
      headerTitleAlign: "left",
    });
  }, [isEditUnit, navigation]);

  // load the unit details if edit mode
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (unitId) {
        try {
          setIsLoading(true);
          const res = await getUnitDetails(unitId);
          if (!cancelled) {
            const unitData = res.data;
            if (unitData)
              setUnit({
                unitNumber: unitData.unitNumber,
                unitType: unitData.unitType,
                floor: unitData.floor,
                squareFootage: unitData.squareFootage,
                bedrooms: unitData.bedrooms,
                bathrooms: unitData.bathrooms,
                balcony: unitData.balcony as any,
                furnished: unitData.furnished as any,
                occupancy: unitData.occupancyStatus as any,
                baseRent: unitData.baseRent,
                baseSecurityDeposit: unitData.baseSecurityDeposit,
                maintenanceCharges: unitData.maintenanceCharges,
                utilityMeterNumber: Number(unitData.utilityMeterNumbers),
                unitImages: unitData.imageUrls,
              });
          }
        } catch {
          if (!cancelled) reset();
        } finally {
          if (!cancelled) setIsLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [unitId, setUnit, reset]);

  // this is to reset the unit details
  useEffect(() => {
    if (!unitId && propertyId) {
      reset();
    }
  }, [unitId, propertyId, reset]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  if (propertyId) {
    return (
      <View style={styles.container}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Add Unit Details</Text>
          <Text style={styles.subtitle}>
            Set up your unit to start managing tenants.
          </Text>
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.componentContainer}>
            <UnitDetails propertyId={propertyId} />
          </View>
        </ScrollView>
      </View>
    );
  } else if (unitId) {
    return (
      <View style={styles.container}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Edit Unit Details</Text>
          <Text style={styles.subtitle}>
            Set up your unit to start managing tenants.
          </Text>
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.componentContainer}>
            <UnitDetails propertyId={propertyId} unitId={unitId} />
          </View>
        </ScrollView>
      </View>
    );
  }
  return null;
};
const AddUnit = () => {
  return Platform.OS === "ios" ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      {RenderContent()}
    </KeyboardAvoidingView>
  ) : (
    RenderContent()
  );
};
export default AddUnit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerSection: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(10),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: theme.colors.primaryTextColor,
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: moderateScale(16),
    color: theme.colors.secondaryTextColor,
    lineHeight: moderateScale(22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(16),
    marginTop: verticalScale(24),
  },
  headerName: {
    fontSize: moderateScale(20),
  },
});
