import { propertyDetailFields } from "@/constants/manager/PropertyDetailFields";
import { PropertyDetailInfo } from "@/schemas/validation";
import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { Property, PropertyFieldType, PropertyType } from "@/types/property";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const PropertyDetail = ({
  currentStep,
  setCurrentStep,
  totalSteps,
}: {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  totalSteps: number;
}) => {
  const { property, setProperty } = usePropertyDetailStore();
  const [propertyDetails, setPropertyDetails] = useState<Property>({
    propertyName: property.propertyName || "",
    propertyManagerName: property.propertyManagerName || "",
    propertyAddress: property.propertyAddress || "",
    numberOfUnits: property.numberOfUnits || 0,
    propertyType: property.propertyType || PropertyType.Residential,
  });
  const [errors, setErrors] = useState<{
    propertyName?: string;
    propertyManagerName?: string;
    propertyAddress?: string;
    numberOfUnits?: string;
    propertyType?: string;
  }>({});

  const propertyTypeOptions = [
    { label: "Residential", value: PropertyType.Residential },
    { label: "Commercial", value: PropertyType.Commercial },
  ];

  // const residentialTypeOptions = [
  //   {}
  // ]
  const handleNextPress = async () => {
    if (currentStep < totalSteps) {
      try {
        const parsed = PropertyDetailInfo.parse(propertyDetails);
        console.log("Valid data:", parsed);
        setErrors({});
        setProperty(propertyDetails);
        setCurrentStep(currentStep + 1);
      } catch (error) {
        if (error instanceof z.ZodError) {
          const formatted = error.format();
          setErrors({
            propertyName: formatted.propertyName?._errors[0],
            propertyManagerName: formatted.propertyManagerName?._errors[0],
            propertyAddress: formatted.propertyAddress?._errors[0],
            numberOfUnits: formatted.numberOfUnits?._errors[0],
            propertyType: formatted.propertyType?._errors[0],
          });
        } else {
          console.error("Unexpected error:", error);
        }
      }
    }
  };
  return (
    <View style={styles.container}>
      {/* Property Details Section */}
      <View style={styles.propertySection}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Add Property Details</Text>
          <Text style={styles.subtitle}>
            Set up your property to start managing tenants.
          </Text>
        </View>

        {propertyDetailFields.map((propertyDetailField) => {
          const fieldName = propertyDetailField.name as keyof Property;

          if (
            propertyDetailField.type === PropertyFieldType.Text ||
            propertyDetailField.type === PropertyFieldType.Number
          ) {
            return (
              <View
                key={propertyDetailField.name}
                style={styles.inputContainer}
              >
                <TextInput
                  label={propertyDetailField.label}
                  value={String(propertyDetails[fieldName] || "")}
                  onChangeText={(text) => {
                    setPropertyDetails((prev) => ({
                      ...prev,
                      [fieldName]:
                        propertyDetailField.type === PropertyFieldType.Number
                          ? Number(text)
                          : text,
                    }));
                    if (
                      errors[propertyDetailField.name as keyof typeof errors]
                    ) {
                      setErrors((prev) => ({
                        ...prev,
                        [propertyDetailField.name]: undefined,
                      }));
                    }
                  }}
                  keyboardType={
                    propertyDetailField.type === PropertyFieldType.Number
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
                {errors[propertyDetailField.name as keyof typeof errors] && (
                  <Text style={styles.errorText}>
                    {errors[propertyDetailField.name as keyof typeof errors]}
                  </Text>
                )}
              </View>
            );
          } else if (propertyDetailField.type === PropertyFieldType.Select) {
            return (
              <View
                key={propertyDetailField.name}
                style={styles.inputContainer}
              >
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={propertyDetails[fieldName]}
                    onValueChange={(value) =>
                      setPropertyDetails((prev) => ({
                        ...prev,
                        [propertyDetailField.name]: value,
                      }))
                    }
                    style={styles.picker}
                  >
                    {propertyTypeOptions.map((option) => (
                      <Picker.Item
                        key={option.value}
                        label={option.label}
                        value={option.value}
                      />
                    ))}
                  </Picker>
                </View>
              </View>
            );
          }

          return null;
        })}

        {/* Next Button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PropertyDetail;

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
});
