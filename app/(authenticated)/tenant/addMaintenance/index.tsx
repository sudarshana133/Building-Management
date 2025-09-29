import { getTenantLeases } from "@/api/tenant/leases";
import {
  createMaintenanceRequest,
  getServiceCategories,
} from "@/api/tenant/maintenance";
import {
  CreateMaintenanceRequestData,
  LeaseDetail,
  ServiceCategory,
} from "@/api/tenant/types";
import DropDown from "@/components/ui/DropDown";
import ImageUploader from "@/components/ui/ImageUploader";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Button, Card, RadioButton, Text, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const AddMaintenance = () => {
  // --- State Management ---
  const [unitList, setUnitList] = useState<LeaseDetail[]>([]);
  const [unitDisplayList, setUnitDisplayList] = useState<string[]>([]);
  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>(
    []
  );
  const [serviceCategoriesDisplayName, setServiceCategoriesDisplayName] =
    useState<string[]>([]);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [priority, setPriority] = useState("low");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);

  const handleSubmit = async () => {
    const serviceCategoryId = serviceCategories.find(
      (category) => category.name === selectedService
    )?.id!;
    const apartmendId = unitList.find(
      (unit) => unit.unitNumber === selectedUnit
    )?.apartmentId!;
    const maintenanceRequest: CreateMaintenanceRequestData = {
      apartmentId: apartmendId,
      serviceCategoryId: serviceCategoryId,
      priority: priority.toUpperCase(),
      description: description,
      title: title,
      photos: photoUrls,
    };
    try {
      await createMaintenanceRequest(maintenanceRequest);
      ToastHelper.success("Maintenance request submitted successfully!");
      router.push("/(authenticated)/tenant/");
    } catch {
      ToastHelper.error({
        title: "Failed to submit request",
      });
    }
  };

  // Getting all the service categories
  useEffect(() => {
    (async () => {
      const [serviceResult, unitResult] = await Promise.allSettled([
        getServiceCategories(),
        getTenantLeases(),
      ]);

      if (serviceResult.status === "fulfilled") {
        setServiceCategories(serviceResult.value.data);
        setServiceCategoriesDisplayName(
          serviceResult.value.data.map((item) => item.name)
        );
      } else {
        console.error(
          "Error fetching service categories:",
          serviceResult.reason
        );
        setServiceCategories([]);
        setServiceCategoriesDisplayName([]);
      }

      if (unitResult.status === "fulfilled") {
        setUnitList(unitResult.value.data);
        setUnitDisplayList(
          unitResult.value.data.map((unit) => unit.unitNumber)
        );
      } else {
        console.error("Error fetching apartments:", unitResult.reason);
        setUnitList([]);
        setUnitDisplayList([]);
      }
    })();
  }, []);
  const getPriorityConfig = (priorityLevel: string) => {
    switch (priorityLevel) {
      case "low":
        return {
          color: "#34A853",
          label: "Low Priority",
          subtitle: "Can wait a few days",
        };
      case "medium":
        return {
          color: "#FBBC05",
          label: "Medium Priority",
          subtitle: "Within 1-2 days",
        };
      case "high":
        return {
          color: "#EA4335",
          label: "High Priority",
          subtitle: "Urgent - same day",
        };
      default:
        return {
          color: "#EA4335",
          label: "High Priority",
          subtitle: "Urgent - same day",
        };
    }
  };

  const searchProperties = async (searchTerm: string) => {
    try {
      // Mock API call - replace with your actual API
      await new Promise((resolve) => setTimeout(resolve, 500));
      const mockResults = [
        `${searchTerm} Estates`,
        `${searchTerm} Complex`,
        "Silver Birch Villa",
        "Oak Ridge Apartment",
      ].filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));
      return mockResults;
    } catch {
      return [];
    }
  };

  const renderContent = () => (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Title of the maintenance Detail */}
      <View style={styles.fieldContainer}>
        <Text style={styles.sectionTitle}>Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.titleInput}
          outlineStyle={styles.titleInputOutline}
          placeholder="Add Title"
          placeholderTextColor="#98A2B3"
          textColor="#101828"
        />
      </View>
      {/* Property Dropdown */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Unit</Text>
        <DropDown
          data={unitDisplayList}
          isSearchable={true}
          onSelecteItem={(item: string) => setSelectedUnit(item)}
          label="label"
          placeholder="Select Unit"
          searchPlaceholder="Search Unit"
          onSearch={searchProperties}
        />
      </View>

      {/* Service Category Dropdown */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Service Category</Text>
        <DropDown
          data={serviceCategoriesDisplayName}
          isSearchable={false}
          onSelecteItem={(item: string) => setSelectedService(item)}
          label="label"
          placeholder="Select Service Category"
          searchPlaceholder="Search Service"
        />
      </View>

      {/* Priority Level */}
      <View style={styles.fieldContainer}>
        <Text style={styles.sectionTitle}>Priority Level</Text>
        <View style={styles.priorityContainer}>
          {["low", "medium", "high"].map((priorityLevel) => {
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
          })}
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
        <Text style={styles.subTitle}>
          Be as detailed as posssible to help us understand your needs.
        </Text>
      </View>

      <View style={styles.fieldContainer}>
        <Text style={styles.sectionTitle}>Photos (Optional)</Text>
        <ImageUploader
          photoUrls={photoUrls}
          setPhotoUrls={setPhotoUrls}
          fileType="MAINTENANCE_IMAGE"
        />
      </View>
      {/* Submit Button */}
      <Button
        mode="contained"
        contentStyle={styles.submitButtonContentStyle}
        style={styles.submitButton}
        labelStyle={styles.submitButtonText}
        onPress={handleSubmit}
        buttonColor="#3366FF"
      >
        Add Maintenance
      </Button>
    </ScrollView>
  );
  return Platform.OS === "ios" ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      {renderContent()}
    </KeyboardAvoidingView>
  ) : (
    renderContent()
  );
};

export default AddMaintenance;

// Your existing styles remain the same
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
  titleInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(14),
    textAlignVertical: "top",
  },
  titleInputOutline: {
    borderRadius: moderateScale(8),
    borderColor: "#D0D5DD",
  },
  submitButton: {
    borderRadius: moderateScale(8),
    elevation: 0,
    marginTop: verticalScale(8),
    shadowOpacity: 0,
  },
  submitButtonContentStyle: {
    paddingVertical: verticalScale(8),
  },
  subTitle: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    color: theme.colors.secondaryTextColor,
    marginTop: verticalScale(8),
    paddingHorizontal: scale(4),
  },
  submitButtonText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
