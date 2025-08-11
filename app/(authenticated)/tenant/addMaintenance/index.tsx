import DropDown from "@/components/ui/DropDown";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, RadioButton, Text, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const AddMaintenance = () => {
  // --- State Management ---
  const [propertyList, setPropertyList] = useState([
    "Silver Birch Villa",
    "Oak Ridge Apartment",
    "Maple Heights Villa",
    "Pine Valley Condo",
    "Cedar Park House",
    "Willow Creek Apartment",
    "Birch Wood Villa",
    "Elm Street Condo",
  ]);
  const [serviceCategories] = useState([
    "Plumbing",
    "Electrical",
    "Appliance Repair",
    "General Maintenance",
  ]);

  const [selectedProperty, setSelectedProperty] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [priority, setPriority] = useState("high");
  const [description, setDescription] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  // --- Functions ---
  const searchProperties = async (searchTerm: string) => {
    // This mock API search function remains for the property dropdown
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const mockApiResults = [
        `${searchTerm} Estates`,
        `${searchTerm} Complex`,
      ].filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));
      setPropertyList((prevList) => [...prevList, ...mockApiResults]);
    } catch (error) {
      console.error("Failed to search properties:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    const maintenanceRequest = {
      property: selectedProperty,
      serviceCategory: selectedService,
      priority: priority,
      description: description,
    };
    console.log("--- Maintenance Request Submitted ---");
    console.log(JSON.stringify(maintenanceRequest, null, 2));
    // You can now send this 'maintenanceRequest' object to your backend API
  };

  // --- Render ---
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Property Dropdown */}
      <Text style={styles.label}>Property</Text>
      <DropDown
        data={propertyList}
        onSelectItem={(item) => setSelectedProperty(item)}
        renderItem={(item) => (
          <Text style={styles.dropdownItemText}>{item}</Text>
        )}
        keyExtractor={(item) => item.toString()}
        isSearchable
        placeholder="Select a property"
        enableApiSearch
        onSearch={searchProperties}
        isLoading={isLoading}
        searchDebounceMs={500}
        style={styles.dropdown}
      />

      {/* Service Category Dropdown */}
      <Text style={styles.label}>Service Category</Text>
      <DropDown
        data={serviceCategories}
        onSelectItem={(item) => setSelectedService(item)}
        renderItem={(item) => (
          <Text style={styles.dropdownItemText}>{item}</Text>
        )}
        keyExtractor={(item) => item.toString()}
        placeholder="Select a service category"
        style={styles.dropdown}
      />

      {/* Priority Level */}
      <Text style={styles.label}>Priority Level</Text>
      <RadioButton.Group
        onValueChange={(newValue) => setPriority(newValue)}
        value={priority}
      >
        <View style={styles.radioItemContainer}>
          <RadioButton.Item
            label="Low Priority"
            value="low"
            color="#34A853"
            style={styles.radioButton}
            labelStyle={styles.radioLabel}
          />
          <Text>Can wait a few days</Text>
        </View>
        <View style={styles.radioItemContainer}>
          <RadioButton.Item
            label="Medium Priority"
            value="medium"
            color="#FBBC05"
            style={styles.radioButton}
            labelStyle={styles.radioLabel}
          />
          <Text>Within 1-2 days</Text>
        </View>
        <View style={styles.radioItemContainer}>
          <RadioButton.Item
            label="High Priority"
            value="high"
            color="#EA4335"
            style={styles.radioButton}
            labelStyle={styles.radioLabel}
          />
          <Text>Urgent - same day</Text>
        </View>
      </RadioButton.Group>

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        numberOfLines={5}
        style={styles.textInput}
        outlineStyle={styles.textInputOutline}
        placeholder="Be as detailed as possible to help us understand your needs"
      />

      {/* Submit Button */}
      <Button
        mode="contained"
        style={styles.submitButton}
        labelStyle={styles.submitButtonText}
        onPress={handleSubmit}
      >
        Add Maintenance
      </Button>
    </ScrollView>
  );
};

export default AddMaintenance;

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },
  contentContainer: {
    padding: scale(16),
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#344054",
    marginBottom: verticalScale(8),
  },
  dropdown: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D0D5DD",
    borderWidth: 1,
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(16),
  },
  dropdownItemText: {
    paddingHorizontal: scale(4),
    paddingVertical: verticalScale(4),
    fontSize: moderateScale(14),
  },
  radioItemContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: "#D0D5DD",
    marginBottom: verticalScale(10),
    overflow: "hidden", // Ensures RadioButton.Item respects the border radius
  },
  radioButton: {
    paddingVertical: verticalScale(4),
  },
  radioLabel: {
    fontSize: moderateScale(14),
    color: "#101828",
    fontWeight: "500",
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(14),
    minHeight: verticalScale(100),
  },
  textInputOutline: {
    borderRadius: moderateScale(8),
    borderColor: "#D0D5DD",
  },
  submitButton: {
    marginTop: verticalScale(24),
    borderRadius: moderateScale(8),
    backgroundColor: "#1A73E8",
    paddingVertical: verticalScale(6),
    elevation: 2,
  },
  submitButtonText: {
    fontSize: moderateScale(16),
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
