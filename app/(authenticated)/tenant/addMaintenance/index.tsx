import DropDown from "@/components/ui/DropDown";
import React, { useCallback, useMemo, useState } from "react";
import { Animated, ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, RadioButton, Text, TextInput } from "react-native-paper";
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
  
  const serviceCategories = useMemo(() => [
    "Plumbing",
    "Electrical",
    "Appliance Repair",
    "General Maintenance",
  ], []);

  const [selectedProperty, setSelectedProperty] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [priority, setPriority] = useState("high");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);
  
  // Use separate animated values for each dropdown
  const [propertyDropdownHeight] = useState(new Animated.Value(0));
  const [serviceDropdownHeight] = useState(new Animated.Value(0));

  // --- Functions ---
  const searchProperties = useCallback(async (searchTerm: string) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 300)); // Reduced from 1000ms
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
  }, []);

  const handleSubmit = useCallback(() => {
    const maintenanceRequest = {
      property: selectedProperty,
      serviceCategory: selectedService,
      priority: priority,
      description: description,
    };
    console.log("--- Maintenance Request Submitted ---");
    console.log(JSON.stringify(maintenanceRequest, null, 2));
  }, [selectedProperty, selectedService, priority, description]);

  const priorityConfigs = useMemo(() => ({
    low: {
      color: "#34A853",
      label: "Low Priority",
      subtitle: "Can wait a few days",
    },
    medium: {
      color: "#FBBC05",
      label: "Medium Priority",
      subtitle: "Within 1-2 days",
    },
    high: {
      color: "#EA4335",
      label: "High Priority",
      subtitle: "Urgent - same day",
    },
  }), []);

  const getPriorityConfig = useCallback((priorityLevel: string) => {
    return priorityConfigs[priorityLevel as keyof typeof priorityConfigs] || priorityConfigs.high;
  }, [priorityConfigs]);

  const handleDropdownStateChange = useCallback((
    dropdownId: string,
    isExpanded: boolean
  ) => {
    const animatedValue = dropdownId === "property" ? propertyDropdownHeight : serviceDropdownHeight;
    const targetHeight = isExpanded ? 150 : 0; // Reduced from 200
    
    if (isExpanded) {
      setExpandedDropdown(dropdownId);
    } else {
      setExpandedDropdown(null);
    }

    // Faster, smoother animation
    Animated.timing(animatedValue, {
      toValue: targetHeight,
      duration: 200, // Reduced from 250ms
      useNativeDriver: false,
    }).start();
  }, [propertyDropdownHeight, serviceDropdownHeight]);

  const renderPriorityCard = useCallback((priorityLevel: string) => {
    const config = getPriorityConfig(priorityLevel);
    const isSelected = priority === priorityLevel;

    return (
      <Card
        key={priorityLevel}
        style={[
          styles.priorityCard,
          isSelected && styles.selectedPriorityCard,
        ]}
        mode="outlined"
      >
        <Card.Content style={styles.priorityContent}>
          <View style={styles.priorityRow}>
            <View style={styles.priorityIndicator}>
              <View
                style={[
                  styles.priorityDot,
                  { backgroundColor: config.color },
                ]}
              />
              <View style={styles.priorityTextContainer}>
                <Text style={styles.priorityLabel}>{config.label}</Text>
                <Text style={styles.prioritySubtitle}>
                  {config.subtitle}
                </Text>
              </View>
            </View>
            <RadioButton
              value={priorityLevel}
              status={isSelected ? "checked" : "unchecked"}
              onPress={() => setPriority(priorityLevel)}
              color={config.color}
            />
          </View>
        </Card.Content>
      </Card>
    );
  }, [priority, getPriorityConfig]);

  // --- Render ---
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      {/* Property Dropdown */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Property</Text>
        <DropDown
          data={propertyList}
          onSelectItem={setSelectedProperty}
          renderItem={(item) => (
            <Text style={styles.dropdownItemText}>{item}</Text>
          )}
          keyExtractor={(item) => item.toString()}
          isSearchable
          placeholder={selectedProperty || "Silver Birch Villa"}
          enableApiSearch
          onSearch={searchProperties}
          isLoading={isLoading}
          searchDebounceMs={300} // Reduced from 500ms
          style={styles.dropdown}
          onExpandStateChange={(isExpanded) =>
            handleDropdownStateChange("property", isExpanded)
          }
        />
        {/* Dynamic spacing for property dropdown */}
        <Animated.View
          style={[
            styles.dropdownSpacer,
            {
              height: propertyDropdownHeight,
              opacity: expandedDropdown === "property" ? 1 : 0,
            },
          ]}
        />
      </View>

      {/* Service Category Dropdown */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Service Category</Text>
        <DropDown
          data={serviceCategories}
          onSelectItem={setSelectedService}
          renderItem={(item) => (
            <Text style={styles.dropdownItemText}>{item}</Text>
          )}
          keyExtractor={(item) => item.toString()}
          placeholder={selectedService || "Service Category"}
          style={styles.dropdown}
          onExpandStateChange={(isExpanded) =>
            handleDropdownStateChange("service", isExpanded)
          }
        />
        {/* Dynamic spacing for service dropdown */}
        <Animated.View
          style={[
            styles.dropdownSpacer,
            {
              height: serviceDropdownHeight,
              opacity: expandedDropdown === "service" ? 1 : 0,
            },
          ]}
        />
      </View>

      {/* Priority Level */}
      <View style={styles.fieldContainer}>
        <Text style={styles.sectionTitle}>Priority Level</Text>
        <View style={styles.priorityContainer}>
          {["low", "medium", "high"].map(renderPriorityCard)}
        </View>
      </View>

      {/* Description */}
      <View style={styles.fieldContainer}>
        <Text style={styles.sectionTitle}>Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          multiline
          numberOfLines={6}
          style={styles.textInput}
          outlineStyle={styles.textInputOutline}
          placeholder="Add Description"
          placeholderTextColor="#98A2B3"
          textColor="#101828"
        />
      </View>

      {/* Submit Button */}
      <Button
        mode="contained"
        style={styles.submitButton}
        labelStyle={styles.submitButtonText}
        onPress={handleSubmit}
        buttonColor="#3366FF"
      >
        Add Maintenance
      </Button>
    </ScrollView>
  );
};

export default AddMaintenance;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  contentContainer: {
    padding: scale(16),
    paddingBottom: verticalScale(32),
  },
  fieldContainer: {
    marginBottom: verticalScale(24),
    position: "relative",
  },
  dropdownSpacer: {
    width: "100%",
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#344054",
    marginBottom: verticalScale(8),
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#3366FF",
    marginBottom: verticalScale(16),
  },
  dropdown: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(8),
    elevation: 0,
    shadowOpacity: 0,
  },
  dropdownItemText: {
    fontSize: moderateScale(14),
    color: "#101828",
    paddingHorizontal: scale(4),
    paddingVertical: verticalScale(4),
  },
  priorityContainer: {
    gap: verticalScale(12),
  },
  priorityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: "#E4E7EC",
    elevation: 0,
    shadowOpacity: 0,
  },
  selectedPriorityCard: {
    borderColor: "#3366FF",
    borderWidth: 2,
  },
  priorityContent: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(16),
  },
  priorityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priorityIndicator: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  priorityDot: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    marginRight: scale(12),
  },
  priorityTextContainer: {
    flex: 1,
  },
  priorityLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#101828",
    marginBottom: verticalScale(2),
  },
  prioritySubtitle: {
    fontSize: moderateScale(14),
    color: "#667085",
    fontWeight: "400",
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(14),
    minHeight: verticalScale(120),
    textAlignVertical: "top",
  },
  textInputOutline: {
    borderRadius: moderateScale(8),
    borderColor: "#D0D5DD",
  },
  submitButton: {
    marginTop: verticalScale(8),
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(8),
    elevation: 0,
    shadowOpacity: 0,
  },
  submitButtonText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
});