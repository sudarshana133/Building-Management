import { addUnitToProperty } from "@/api/manager/property";
import { editUnit } from "@/api/manager/unit";
import ImageUploader from "@/components/ui/ImageUploader";
import ToastHelper from "@/components/ui/Toast";
import { unitDetailFields } from "@/constants/manager/UnitDetailFields";
import { UnitDetailInfo } from "@/schemas/validation";
import { useUnitDetailStore } from "@/store/unitDetailForm";
import { theme } from "@/styles/theme";
import {
  Balcony,
  Furnished,
  Occupancy,
  UnitDetail,
  UnitDetailFieldType,
} from "@/types/unitdetail";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, RadioButton, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const UnitDetails = ({
  propertyId,
  unitId,
}: {
  propertyId?: string;
  unitId?: string;
}) => {
  const { unit, setUnit, reset } = useUnitDetailStore();
  console.log(unitId, "unit details", unit);
  const [isLoading, setIsLoading] = useState(false);
  const [unitDetails, setUnitDetails] = useState<UnitDetail>({
    unitNumber: unit.unitNumber || "",
    unitType: unit.unitType || "",
    floor: unit.floor,
    squareFootage: unit.squareFootage,
    bedrooms: unit.bedrooms,
    bathrooms: unit.bathrooms,
    balcony: unit.balcony || Balcony.Yes,
    furnished: unit.furnished || Furnished.Furnished,
    occupancy: unit.occupancy || Occupancy.Vacant,
    baseRent: unit.baseRent,
    baseSecurityDeposit: unit.baseSecurityDeposit,
    maintenanceCharges: unit.maintenanceCharges,
    utilityMeterNumber: unit.utilityMeterNumber,
    unitImages: unit.unitImages || [],
  });
  const router = useRouter();

  const [errors, setErrors] = useState<
    Partial<Record<keyof UnitDetail, string>>
  >({});

  // This is to sync the store values to local values
  useEffect(() => {
    setUnitDetails(unit);
  }, [unit]);

  const handleFinish = async () => {
    try {
      setIsLoading(true);
      UnitDetailInfo.parse(unitDetails);
      setErrors({});
      setUnit(unitDetails);
      // This means we are adding new unit
      if (propertyId) {
        const res = await addUnitToProperty(unit, propertyId);
        if (res) {
          router.push("/(authenticated)/manager/");
          reset();
          ToastHelper.success({
            title: "Added new unit",
          });
        } else {
          throw new Error("Failed to add unit to property");
        }
      } else if (unitId) {
        const res = await editUnit(
          {
            unitNumber: unitDetails.unitNumber,
            unitType: unitDetails.unitType,
            floor: unitDetails.floor,
            squareFootage: unitDetails.squareFootage,
            bedrooms: unitDetails.bedrooms,
            bathrooms: unitDetails.bathrooms,
            balcony: unitDetails.balcony,
            furnished: unitDetails.furnished,
            occupancyStatus: unitDetails.occupancy,
            baseRent: unitDetails.baseRent,
            baseSecurityDeposit: unitDetails.baseSecurityDeposit,
            maintenanceCharges: unitDetails.maintenanceCharges,
            utilityMeterNumbers: String(unitDetails.utilityMeterNumber),
            images: unitDetails.unitImages,
          },
          unitId
        );
        if (res) {
          ToastHelper.success({
            title: "Edited unit",
          });
          reset();
          router.back()
        } else {
          throw new Error("Failed to edit unit");
        }
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formatted = error.format();
        setErrors({
          unitNumber: formatted.unitNumber?._errors[0],
          unitType: formatted.unitType?._errors[0],
          floor: formatted.floor?._errors[0],
          squareFootage: formatted.squareFootage?._errors[0],
          bedrooms: formatted.bedrooms?._errors[0],
          bathrooms: formatted.bathrooms?._errors[0],
          balcony: formatted.balcony?._errors[0],
          furnished: formatted.furnished?._errors[0],
          occupancy: formatted.occupancy?._errors[0],
          baseRent: formatted.rent?._errors[0],
          baseSecurityDeposit: formatted.securityDeposit?._errors[0],
          maintenanceCharges: formatted.maintenanceCharges?._errors[0],
          utilityMeterNumber: formatted.utilityMeterNumber?._errors[0],
        });
      } else {
        ToastHelper.error({
          title: unitId
            ? "Failed to edit unit"
            : "Failed to add unit to property",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {unitDetailFields.map((field) => {
        const fieldName = field.name as keyof UnitDetail;

        if (
          field.type === UnitDetailFieldType.Text ||
          field.type === UnitDetailFieldType.Number
        ) {
          return (
            <View key={field.name} style={styles.inputContainer}>
              <TextInput
                label={field.label}
                value={String(unitDetails[fieldName] ?? "")}
                onChangeText={(text) => {
                  setUnitDetails((prev) => ({
                    ...prev,
                    [fieldName]:
                      field.type === UnitDetailFieldType.Number
                        ? Number(text)
                        : text,
                  }));
                  if (errors[fieldName]) {
                    setErrors((prev) => ({
                      ...prev,
                      [fieldName]: undefined,
                    }));
                  }
                }}
                keyboardType={
                  field.type === UnitDetailFieldType.Number
                    ? "numeric"
                    : "default"
                }
                style={styles.textInput}
                contentStyle={styles.textInputContent}
                mode="outlined"
                theme={{
                  colors: {
                    primary: "#6366F1",
                    outline: "#E5E7EB",
                    onSurfaceVariant: "#9CA3AF",
                    error: "#FF4444",
                  },
                }}
              />
              {errors[fieldName] && (
                <Text style={styles.errorText}>{errors[fieldName]}</Text>
              )}
            </View>
          );
        } else if (field.type === UnitDetailFieldType.Radio) {
          let options: string[] = [];

          if (field.name === "balcony") options = Object.values(Balcony);
          if (field.name === "furnished") options = Object.values(Furnished);
          if (field.name === "occupancy") options = Object.values(Occupancy);

          return (
            <View key={field.name} style={styles.inputContainer}>
              <Text style={styles.radioLabel}>{field.label}</Text>
              <RadioButton.Group
                onValueChange={(newValue) =>
                  setUnitDetails((prev) => ({
                    ...prev,
                    [fieldName]: newValue,
                  }))
                }
                value={unitDetails[fieldName] as string}
              >
                <View style={styles.radioGroup}>
                  {options.map((option) => (
                    <View key={option} style={styles.radioItem}>
                      <RadioButton value={option} />
                      <Text>
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </Text>
                    </View>
                  ))}
                </View>
              </RadioButton.Group>
              {errors[fieldName] && (
                <Text style={styles.errorText}>{errors[fieldName]}</Text>
              )}
            </View>
          );
        }

        return null;
      })}

      {/* Unit images section */}
      <ImageUploader
        photoUrls={unitDetails.unitImages || []}
        setPhotoUrls={(urls) =>
          setUnitDetails((prev) => ({
            ...prev,
            unitImages: urls as string[],
          }))
        }
        fileType="APARTMENT"
      />
      <Button
        mode="contained"
        contentStyle={styles.primaryButton}
        style={{ backgroundColor: theme.colors.primary }}
        labelStyle={styles.primaryButtonText}
        onPress={handleFinish}
        loading={isLoading}
        disabled={isLoading}
      >
        Finish
      </Button>
    </View>
  );
};

export default UnitDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  propertySection: {
    flex: 1,
    paddingTop: verticalScale(20),
  },
  inputContainer: {
    marginBottom: verticalScale(20),
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(16),
  },
  textInputContent: {
    paddingVertical: verticalScale(8),
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: moderateScale(8),
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  picker: {
    backgroundColor: "#FFFFFF",
    color: "#1F2937",
  },
  nextButton: {
    backgroundColor: "#2F61D5",
    paddingVertical: verticalScale(16),
    borderRadius: moderateScale(12),
    alignItems: "center",
    marginTop: verticalScale(20),
    marginBottom: verticalScale(40),
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  errorText: {
    color: "#FF4444",
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
  radioGroupLabel: {
    color: "#6B7280",
    fontSize: moderateScale(16),
    paddingLeft: moderateScale(4),
    marginBottom: verticalScale(8),
  },
  radioGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioLabel: {
    fontSize: moderateScale(16),
    marginBottom: verticalScale(4),
    color: "#374151",
  },
  primaryButton: {
    borderRadius: scale(8),
    marginVertical: scale(10),
  },
  primaryButtonText: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
