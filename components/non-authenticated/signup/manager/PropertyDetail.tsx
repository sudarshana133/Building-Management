import { propertyDetailFields } from "@/constants/manager/PropertyDetailFields";
import { Property, PropertyFieldType, PropertyType } from "@/types/property";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import { moderateScale, verticalScale } from "react-native-size-matters";

const PropertyDetail = () => {
  const [propertyDetails, setPropertyDetails] = useState<Property>({
    propertyName: "",
    propertyManagerName: "",
    propertyAddress: "",
    numberOfUnits: 0,
    propertyType: PropertyType.Residential,
  });

  const propertyTypeOptions = [
    { label: "Residential", value: PropertyType.Residential },
    { label: "Commercial", value: PropertyType.Commercial },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>Add property Details</Text>
        <Text style={styles.subtitle}>
          Set up your property to start managing tenants
        </Text>
      </View>

      {propertyDetailFields.map((propertyDetailField) => {
        const fieldName = propertyDetailField.name as keyof Property;

        if (
          propertyDetailField.type === PropertyFieldType.Text ||
          propertyDetailField.type === PropertyFieldType.Number
        ) {
          return (
            <View key={propertyDetailField.name} style={styles.inputContainer}>
              <TextInput
                label={propertyDetailField.label}
                value={String(propertyDetails[fieldName] || "")}
                onChangeText={(text) =>
                  setPropertyDetails((prev) => ({
                    ...prev,
                    [fieldName]:
                      propertyDetailField.type === PropertyFieldType.Number
                        ? Number(text)
                        : text,
                  }))
                }
                keyboardType={
                  propertyDetailField.type === PropertyFieldType.Number
                    ? "numeric"
                    : "default"
                }
                style={styles.textInput}
                contentStyle={styles.textInputContent}
                theme={{
                  colors: {
                    primary: "#2F61D5",
                    onSurfaceVariant: "#6B7280",
                    error: "#FF4444",
                  },
                }}
              />
            </View>
          );
        } else if (propertyDetailField.type === PropertyFieldType.Select) {
          return (
            <View key={propertyDetailField.name} style={styles.inputContainer}>
              <Text style={styles.pickerLabel}>
                {propertyDetailField.label}
              </Text>
              <Picker
                selectedValue={propertyDetails[fieldName]}
                onValueChange={(value) =>
                  setPropertyDetails((prev) => ({
                    ...prev,
                    [fieldName]: value,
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
          );
        }

        return null;
      })}
    </View>
  );
};

export default PropertyDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(16),
  },
  headerSection: {
    marginBottom: verticalScale(24),
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#1F2937",
  },
  subtitle: {
    fontSize: moderateScale(14),
    color: "#6B7280",
    marginTop: verticalScale(4),
  },
  inputContainer: {
    marginBottom: verticalScale(16),
  },
  textInput: {
    backgroundColor: "#FFFFFF",
  },
  textInputContent: {
    paddingVertical: verticalScale(4),
  },
  pickerLabel: {
    fontSize: moderateScale(14),
    marginBottom: verticalScale(6),
    color: "#374151",
  },
  picker: {
    backgroundColor: "#F3F4F6",
    borderRadius: moderateScale(8),
  },
});
