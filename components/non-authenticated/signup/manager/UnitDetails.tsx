import { unitDetailFields } from "@/constants/manager/UnitDetailFields";
import { UnitDetailInfo } from "@/schemas/validation";
import { useManagerUserFormStore } from "@/store/managerUserProfileForm";
import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { useUnitDetailStore } from "@/store/unitDetailForm";
import {
  Balcony,
  Furnished,
  Occupancy,
  UnitDetail,
  UnitDetailFieldType,
} from "@/types/unitdetail";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RadioButton, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const UnitDetails = () => {
  const { unit, setUnit } = useUnitDetailStore();
  const { userDetails } = useManagerUserFormStore();
  const { property } = usePropertyDetailStore();
  const [unitDetails, setUnitDetails] = useState<UnitDetail>({
    unitNumber: unit.unitNumber || "",
    unitType: unit.unitType || "",
    floor: unit.floor || 0,
    squareFootage: unit.squareFootage || 0,
    bedrooms: unit.bedrooms || 0,
    bathrooms: unit.bathrooms || 0,
    balcony: unit.balcony || Balcony.Yes,
    furnished: unit.furnished || Furnished.Furnished,
    occupancy: unit.occupancy || Occupancy.Occupied,
    rent: unit.rent || 0,
    securityDeposit: unit.securityDeposit || 0,
    maintenanceCharges: unit.maintenanceCharges || 0,
    utilityMeterNumber: unit.utilityMeterNumber || 0,
  });
  const router = useRouter();

  const [errors, setErrors] = useState<
    Partial<Record<keyof UnitDetail, string>>
  >({});

  const handleNextPress = async () => {
    try {
      const parsed = UnitDetailInfo.parse(unitDetails);
      console.log("Valid data:", parsed);
      setErrors({});
      setUnit(unitDetails);
      router.push("/(authenticated)/manager");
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
          rent: formatted.rent?._errors[0],
          securityDeposit: formatted.securityDeposit?._errors[0],
          maintenanceCharges: formatted.maintenanceCharges?._errors[0],
          utilityMeterNumber: formatted.utilityMeterNumber?._errors[0],
        });
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>Unit Details</Text>
        <Text style={styles.subtitle}>
          Set up your property to start managing tenants.
        </Text>
      </View>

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

      <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
        <Text style={styles.nextButtonText}>Finish</Text>
      </TouchableOpacity>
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
  headerSection: {
    marginBottom: verticalScale(24),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: moderateScale(16),
    color: "#6B7280",
    lineHeight: moderateScale(22),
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
});
