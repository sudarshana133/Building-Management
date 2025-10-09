import { addProperty, editProperty } from "@/api/manager/property";
import ImageUploader from "@/components/ui/ImageUploader";
import ToastHelper from "@/components/ui/Toast";
import { propertyDetailFields } from "@/constants/manager/PropertyDetailFields";
import { PropertyDetailInfo } from "@/schemas/validation";
import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { theme } from "@/styles/theme";
import { Property, PropertyFieldType, PropertyType } from "@/types/property";
import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const PropertyDetail = ({
  currentStep,
  setCurrentStep,
  totalSteps,
  setPropertyId,
  propertyId,
}: {
  currentStep?: number;
  setCurrentStep?: React.Dispatch<React.SetStateAction<number>>;
  totalSteps?: number;
  setPropertyId?: React.Dispatch<React.SetStateAction<string>>;
  propertyId?: string;
}) => {
  const { property, setProperty, reset } = usePropertyDetailStore();
  const [propertyDetails, setPropertyDetails] = useState<Property>({
    propertyName: property.propertyName || "",
    propertyAddress: property.propertyAddress || "",
    numberOfUnits: property.numberOfUnits || 0,
    propertyType: property.propertyType || PropertyType.Residential,
    propertyImages: property.propertyImages || [],
  });
  useEffect(() => {
    setPropertyDetails(property);
  }, [property]);

  const [errors, setErrors] = useState<{
    propertyName?: string;
    propertyAddress?: string;
    numberOfUnits?: string;
    propertyType?: string;
  }>({});

  const propertyTypeOptions = [
    { label: "Residential", value: PropertyType.Residential },
    { label: "Commercial", value: PropertyType.Commercial },
  ];

  const handleNextPress = async () => {
    if (currentStep && totalSteps && currentStep < totalSteps) {
      try {
        PropertyDetailInfo.parse(propertyDetails);
        setErrors({});
        setProperty(propertyDetails);
        if (setPropertyId) {
          const res = await addProperty(propertyDetails);
          if (res) {
            setPropertyId(res.data.id);
            if (setCurrentStep) {
              setCurrentStep(currentStep + 1);
            }
            ToastHelper.success({
              title: `Property "${propertyDetails.propertyName}" added successfully.`,
            });
            reset();
          } else {
            throw new Error("Error occured while adding property");
          }
        }
      } catch (error) {
        console.log(JSON.stringify(error));
        if (error instanceof z.ZodError) {
          const formatted = error.format();
          setErrors({
            propertyName: formatted.propertyName?._errors[0],
            propertyAddress: formatted.propertyAddress?._errors[0],
            numberOfUnits: formatted.numberOfUnits?._errors[0],
            propertyType: formatted.propertyType?._errors[0],
          });
        } else {
          ToastHelper.error({
            title: "Error occured while adding property",
          });
        }
      }
    } else {
      // If the current step is not there it means we are editing
      if (propertyId) {
        try {
          // This means we are trying to edit the property
          const res = await editProperty(propertyDetails, propertyId);
          if (res.success) {
            ToastHelper.success({
              title: `Successfuly updated`,
              message: `Property "${propertyDetails.propertyName}" updated successfully.`,
            });
          } else {
            throw new Error("Error occured while updating property");
          }
        } catch {
          ToastHelper.error({
            title: "Error occured while updating property",
          });
        }
      }
    }
  };
  return (
    <View style={styles.container}>
      {/* Property Details Section */}
      <View style={styles.propertySection}>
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

        {/* Images section */}
        <View style={styles.fieldContainer}>
          <Text style={styles.sectionTitle}>Property Images (Optional)</Text>
          <ImageUploader
            photoUrls={
              propertyDetails.propertyImages
                ? propertyDetails.propertyImages
                : []
            }
            setPhotoUrls={(urls) =>
              setPropertyDetails((prev) => ({
                ...prev,
                propertyImages: urls as string[],
              }))
            }
            fileType="PROPERTY"
          />
        </View>
        {/* Next Button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
          <Text style={styles.nextButtonText}>
            {propertyId ? "Update" : "Next"}
          </Text>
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
    color: theme.colors.error,
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },
  fieldContainer: {
    marginBottom: verticalScale(24),
    position: "relative",
  },
  sectionTitle: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: theme.colors.primary,
  },
});
