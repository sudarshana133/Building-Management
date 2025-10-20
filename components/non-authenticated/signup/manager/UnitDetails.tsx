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
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Button, Card, RadioButton, TextInput } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const UnitDetails = ({
  propertyId,
  unitId,
}: {
  propertyId?: string;
  unitId?: string;
}) => {
  const { unit, setUnit, reset } = useUnitDetailStore();
  const [isLoading, setIsLoading] = useState(false);

  // Initialize with proper default values - empty strings for display, not 0
  const [unitDetails, setUnitDetails] = useState<UnitDetail>({
    unitNumber: unit.unitNumber || "",
    unitType: unit.unitType || "",
    floor: unit.floor || 0,
    squareFootage: unit.squareFootage || 0,
    bedrooms: unit.bedrooms || 0,
    bathrooms: unit.bathrooms || 0,
    balcony: unit.balcony || Balcony.Yes,
    furnished: unit.furnished || Furnished.Furnished,
    occupancy: unit.occupancy || Occupancy.Vacant,
    baseRent: unit.baseRent || 0,
    baseSecurityDeposit: unit.baseSecurityDeposit || 0,
    maintenanceCharges: unit.maintenanceCharges || 0,
    utilityMeterNumber: unit.utilityMeterNumber || 0,
    unitImages: unit.unitImages || [],
  });

  // Separate state for display values to handle empty numeric inputs
  const [displayValues, setDisplayValues] = useState<Record<string, string>>({
    floor: unit.floor ? String(unit.floor) : "",
    squareFootage: unit.squareFootage ? String(unit.squareFootage) : "",
    bedrooms: unit.bedrooms ? String(unit.bedrooms) : "",
    bathrooms: unit.bathrooms ? String(unit.bathrooms) : "",
    baseRent: unit.baseRent ? String(unit.baseRent) : "",
    baseSecurityDeposit: unit.baseSecurityDeposit
      ? String(unit.baseSecurityDeposit)
      : "",
    maintenanceCharges: unit.maintenanceCharges
      ? String(unit.maintenanceCharges)
      : "",
    utilityMeterNumber: unit.utilityMeterNumber
      ? String(unit.utilityMeterNumber)
      : "",
  });

  const router = useRouter();
  const [errors, setErrors] = useState<
    Partial<Record<keyof UnitDetail, string>>
  >({});

  // Sync store values to local values only when component mounts
  useEffect(() => {
    if (unit && Object.keys(unit).length > 0) {
      setUnitDetails(unit);
      setDisplayValues({
        floor: unit.floor ? String(unit.floor) : "",
        squareFootage: unit.squareFootage ? String(unit.squareFootage) : "",
        bedrooms: unit.bedrooms ? String(unit.bedrooms) : "",
        bathrooms: unit.bathrooms ? String(unit.bathrooms) : "",
        baseRent: unit.baseRent ? String(unit.baseRent) : "",
        baseSecurityDeposit: unit.baseSecurityDeposit
          ? String(unit.baseSecurityDeposit)
          : "",
        maintenanceCharges: unit.maintenanceCharges
          ? String(unit.maintenanceCharges)
          : "",
        utilityMeterNumber: unit.utilityMeterNumber
          ? String(unit.utilityMeterNumber)
          : "",
      });
    }
  }, [unit]);

  const handleNumericChange = (fieldName: string, text: string) => {
    // Update display value
    setDisplayValues((prev) => ({
      ...prev,
      [fieldName]: text,
    }));

    // Update actual value - only set number if text is not empty
    const numericValue = text.trim() === "" ? 0 : Number(text);
    setUnitDetails((prev) => ({
      ...prev,
      [fieldName]: numericValue,
    }));

    // Clear error if exists
    if (errors[fieldName as keyof UnitDetail]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    }
  };

  const handleTextChange = (fieldName: string, text: string) => {
    setUnitDetails((prev) => ({
      ...prev,
      [fieldName]: text,
    }));

    if (errors[fieldName as keyof UnitDetail]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    }
  };

  const handleFinish = async () => {
    try {
      setIsLoading(true);
      UnitDetailInfo.parse(unitDetails);
      setErrors({});
      setUnit(unitDetails);

      if (propertyId) {
        const res = await addUnitToProperty(unitDetails, propertyId);
        if (res) {
          router.push("/(authenticated)/manager/");
          reset();
          ToastHelper.success({
            title: "Unit Added Successfully",
            message: "New unit has been added to the property",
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
            title: "Unit Updated Successfully",
            message: "Unit details have been updated",
          });
          reset();
          router.back();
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
          title: unitId ? "Failed to Update Unit" : "Failed to Add Unit",
          message: "Please try again or contact support",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderTextInput = (field: any) => {
    const fieldName = field.name as keyof UnitDetail;
    const isNumeric = field.type === UnitDetailFieldType.Number;
    const displayValue = isNumeric
      ? displayValues[fieldName as string] || ""
      : String(unitDetails[fieldName] ?? "");

    return (
      <View key={field.name} style={styles.inputContainer}>
        <TextInput
          label={field.label}
          value={displayValue}
          onChangeText={(text) => {
            if (isNumeric) {
              // Only allow numeric input
              const numericText = text.replace(/[^0-9]/g, "");
              handleNumericChange(fieldName as string, numericText);
            } else {
              handleTextChange(fieldName as string, text);
            }
          }}
          keyboardType={isNumeric ? "numeric" : "default"}
          style={styles.textInput}
          contentStyle={styles.textInputContent}
          mode="outlined"
          outlineColor={
            errors[fieldName]
              ? theme.colors.error
              : theme.colors.secondaryBackground
          }
          activeOutlineColor={
            errors[fieldName] ? theme.colors.error : theme.colors.primary
          }
          error={!!errors[fieldName]}
          theme={{
            colors: {
              primary: theme.colors.primary,
              outline: theme.colors.secondaryBackground,
              onSurfaceVariant: theme.colors.secondaryTextColor,
              error: theme.colors.error,
            },
          }}
        />
        {errors[fieldName] && (
          <Text style={styles.errorText}>{errors[fieldName]}</Text>
        )}
      </View>
    );
  };

  const renderRadioGroup = (field: any) => {
    const fieldName = field.name as keyof UnitDetail;
    let options: string[] = [];

    if (field.name === "balcony") options = Object.values(Balcony);
    if (field.name === "furnished") options = Object.values(Furnished);
    if (field.name === "occupancy") options = Object.values(Occupancy);

    return (
      <View key={field.name} style={styles.radioContainer}>
        <Text style={styles.radioLabel}>{field.label}</Text>
        <Card style={styles.radioCard}>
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
                  <RadioButton value={option} color={theme.colors.primary} />
                  <Text style={styles.radioOptionText}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Text>
                </View>
              ))}
            </View>
          </RadioButton.Group>
        </Card>
        {errors[fieldName] && (
          <Text style={styles.errorText}>{errors[fieldName]}</Text>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.contentContainer}>
        {unitDetailFields.map((field) => {
          if (
            field.type === UnitDetailFieldType.Text ||
            field.type === UnitDetailFieldType.Number
          ) {
            return renderTextInput(field);
          } else if (field.type === UnitDetailFieldType.Radio) {
            return renderRadioGroup(field);
          }
          return null;
        })}

        {/* Unit images section */}
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Unit Photos</Text>
          <Text style={styles.sectionSubtitle}>
            Add photos to help explain the property details
          </Text>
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
        </View>

        <Button
          mode="contained"
          contentStyle={styles.primaryButton}
          style={[
            styles.finishButtonContainer,
            {
              backgroundColor: isLoading
                ? theme.colors.disabledBackground
                : theme.colors.primary,
            },
          ]}
          labelStyle={[
            styles.primaryButtonText,
            {
              color: isLoading
                ? theme.colors.secondaryTextColor
                : theme.colors.surface,
            },
          ]}
          onPress={handleFinish}
          loading={isLoading}
          disabled={isLoading}
        >
          {unitId ? "Update Unit" : "Add Unit"}
        </Button>
      </View>
    </ScrollView>
  );
};

export default UnitDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    paddingBottom: verticalScale(100),
  },
  inputContainer: {
    marginBottom: verticalScale(20),
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    fontSize: scale(16),
    borderRadius: scale(12),
  },
  textInputContent: {
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    fontSize: scale(16),
  },
  radioContainer: {
    marginBottom: verticalScale(24),
  },
  radioLabel: {
    fontSize: scale(16),
    fontWeight: "600",
    marginBottom: verticalScale(8),
    color: theme.colors.primaryTextColor,
  },
  radioCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: scale(12),
    padding: scale(16),
    elevation: 0,
    borderWidth: 1,
    borderColor: theme.colors.secondaryBackground,
  },
  radioGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(16),
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: scale(100),
  },
  radioOptionText: {
    fontSize: scale(14),
    color: theme.colors.primaryTextColor,
    marginLeft: scale(4),
  },
  imageSection: {
    marginVertical: verticalScale(24),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: "600",
    color: theme.colors.primaryTextColor,
    marginBottom: verticalScale(4),
  },
  sectionSubtitle: {
    fontSize: scale(14),
    color: theme.colors.secondaryTextColor,
    marginBottom: verticalScale(16),
  },
  errorText: {
    color: theme.colors.error,
    fontSize: scale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
  finishButtonContainer: {
    marginTop: verticalScale(20),
    borderRadius: scale(12),
    elevation: 2,
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  primaryButton: {
    paddingVertical: verticalScale(12),
  },
  primaryButtonText: {
    fontSize: scale(16),
    fontWeight: "600",
  },
});
