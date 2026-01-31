import { LeaseSigningStatus } from "@/api/docusign/types";
import { editTenantLease } from "@/api/manager/lease";
import { connectTenantToProperty, getAllTenants } from "@/api/manager/tenant";
import { unoccupiedUnits } from "@/api/manager/unit";
import { UnitData } from "@/api/types";
import LeaseAgreementSection from "@/components/authenticated/manager/LeaseAgreementSection";
import DropDown from "@/components/ui/DropDown";
import ToastHelper from "@/components/ui/Toast";
import {
  addTenantFields,
  editTenantFields,
} from "@/constants/manager/AddTenantFields";
import { AddTenantFormInfo, EditTenantFormInfo } from "@/schemas/validation";
import { theme } from "@/styles/theme";
import { AddTenantType, EditTenantType } from "@/types/shared/tenant";
import { FieldType } from "@/types/shared/userInfo";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

const AddTenantForm = ({
  initialData,
  isEditMode,
}: {
  initialData: EditTenantType | null;
  isEditMode: boolean;
}) => {
  const [addTenantData, setAddTenantData] = useState<AddTenantType>({
    tenant: "",
    unit: "",
    leaseStartDate: initialData?.leaseStartDate || new Date(),
    leaseEndDate: initialData?.leaseEndDate || new Date(),
    rentAmount: initialData?.rentAmount || 0,
    securityDeposit: initialData?.securityDeposit || 0,
  });

  const [errors, setErrors] = useState<{
    tenant?: string;
    unit?: string;
    leaseStartDate?: string;
    leaseEndDate?: string;
    rentAmount?: string;
    securityDeposit?: string;
  }>({});

  const [tenants, setTenants] = useState<string[]>([]);
  const [units, setUnits] = useState<UnitData[]>([]);
  const [unitsNames, setUnitNames] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState<{
    field: "leaseStartDate" | "leaseEndDate" | null;
    visible: boolean;
  }>({ field: null, visible: false });

  const [leaseSigningStatus, setLeaseSigningStatus] =
    useState<LeaseSigningStatus | null>(
      initialData?.leaseSigningStatus || null,
    );

  const handleLeaseStatusChange = (status: LeaseSigningStatus) => {
    setLeaseSigningStatus(status);
  };

  const handleDateChange = (event: any, selectedDate?: Date | undefined) => {
    if (event.type === "dismissed") {
      setShowDatePicker({ field: null, visible: false });
      return;
    }
    if (selectedDate && showDatePicker.field) {
      setAddTenantData((prev) => ({
        ...prev,
        [showDatePicker.field as keyof AddTenantType]: selectedDate,
      }));

      // Clear error when user selects a valid date
      if (errors[showDatePicker.field as keyof typeof errors]) {
        setErrors((prev) => ({
          ...prev,
          [showDatePicker.field as keyof typeof errors]: undefined,
        }));
      }
    }
    setShowDatePicker({ field: null, visible: false });
  };

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      const schema = isEditMode ? EditTenantFormInfo : AddTenantFormInfo;
      await schema.parseAsync(addTenantData);
      setErrors({});
      const apartmentId = units.find(
        (unit) => unit.unitNumber === addTenantData.unit,
      )?.id!;
      if (!initialData && !isEditMode) {
        await connectTenantToProperty({
          tenantEmail: addTenantData.tenant.trim(),
          apartmentId: apartmentId,
          startDate: addTenantData.leaseStartDate.toISOString().split("T")[0],
          endDate: addTenantData.leaseEndDate.toISOString().split("T")[0],
          monthlyRent: addTenantData.rentAmount,
          securityDeposit: addTenantData.securityDeposit,
        });
        ToastHelper.success({
          title: "Tenant Added Successfully",
        });
        router.back();
      }
      if (isEditMode && initialData) {
        await editTenantLease(
          {
            startDate:
              addTenantData.leaseStartDate.toISOString().split("T")[0] ||
              initialData.leaseStartDate.toString().split("T")[0],
            endDate:
              addTenantData.leaseEndDate.toISOString().split("T")[0] ||
              initialData.leaseEndDate.toString().split("T")[0],
            monthlyRent: addTenantData.rentAmount || initialData.rentAmount,
            securityDeposit:
              addTenantData.securityDeposit || initialData.securityDeposit,
          },
          initialData.leaseConnectionId,
        );
        ToastHelper.success({
          title: "Lease Updated Successfully",
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: typeof errors = {};

        error.issues.forEach((issue) => {
          const fieldName = issue.path[0] as keyof typeof errors;
          if (fieldName && !newErrors[fieldName]) {
            newErrors[fieldName] = issue.message;
          }
        });
        setErrors(newErrors);
      } else {
        ToastHelper.error({
          title: error instanceof Error ? error.message : "Error",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialData) {
      setAddTenantData({
        ...initialData,
        leaseStartDate: new Date(initialData.leaseStartDate),
        leaseEndDate: new Date(initialData.leaseEndDate),
        tenant: "",
        unit: "",
      });
    }
  }, [initialData]);

  useEffect(() => {
    (async () => {
      try {
        const [unitsRes, tenantsRes] = await Promise.all([
          unoccupiedUnits(),
          getAllTenants(),
        ]);
        setTenants(tenantsRes.data.map((tenant) => tenant.email));
        setUnits(unitsRes.data);
        setUnitNames(unitsRes.data.map((unit) => unit.unitNumber));
      } catch (error) {}
    })();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {!isEditMode &&
          addTenantFields.map((field) => {
            if (
              field.type === FieldType.Text ||
              field.type === FieldType.Number
            ) {
              return (
                <View key={field.name} style={styles.inputContainer}>
                  <TextInput
                    label={field.label}
                    value={String(
                      addTenantData[field.name as keyof AddTenantType] || "",
                    )}
                    keyboardType={
                      field.type === FieldType.Number ? "numeric" : "default"
                    }
                    onChangeText={(text) => {
                      setAddTenantData((prev) => ({
                        ...prev,
                        [field.name]:
                          field.type === FieldType.Number
                            ? text === ""
                              ? ""
                              : Number(text)
                            : text,
                      }));
                      if (errors[field.name as keyof typeof errors]) {
                        setErrors((prev) => ({
                          ...prev,
                          [field.name]: undefined,
                        }));
                      }
                    }}
                    error={!!errors[field.name as keyof typeof errors]}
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
                  {errors[field.name as keyof typeof errors] && (
                    <Text style={styles.errorText}>
                      {errors[field.name as keyof typeof errors]}
                    </Text>
                  )}
                </View>
              );
            } else if (field.type === FieldType.Select) {
              return (
                <View key={field.name} style={styles.inputContainer}>
                  <DropDown
                    selectedValue={
                      addTenantData[field.name as keyof AddTenantType] as string
                    }
                    data={field.name === "tenant" ? tenants : unitsNames}
                    isSearchable={true}
                    label={field.label}
                    onSearch={field.searchFunc}
                    onSelecteItem={(item: string) => {
                      setAddTenantData((prev) => ({
                        ...prev,
                        [field.name]: item,
                      }));

                      // Clear error when user selects an item
                      if (errors[field.name as keyof typeof errors]) {
                        setErrors((prev) => ({
                          ...prev,
                          [field.name]: undefined,
                        }));
                      }
                    }}
                    placeholder={field.placeholder!}
                    searchPlaceholder={field.searchPlaceholder!}
                  />
                  {errors[field.name as keyof typeof errors] && (
                    <Text style={styles.errorText}>
                      {errors[field.name as keyof typeof errors]}
                    </Text>
                  )}
                </View>
              );
            } else if (field.type === FieldType.Date) {
              const dateValue = addTenantData[
                field.name as keyof AddTenantType
              ] as Date | undefined;
              return (
                <View key={field.name} style={styles.inputContainer}>
                  <TouchableOpacity
                    onPress={() =>
                      setShowDatePicker({
                        field: field.name as any,
                        visible: true,
                      })
                    }
                  >
                    <TextInput
                      label={field.label}
                      value={dateValue ? dateValue.toLocaleDateString() : ""}
                      editable={false}
                      style={styles.textInput}
                      contentStyle={styles.textInputContent}
                      error={!!errors[field.name as keyof typeof errors]}
                      theme={{
                        colors: {
                          primary: "#2F61D5",
                          onSurfaceVariant: "#6B7280",
                          error: "#FF4444",
                        },
                      }}
                      right={
                        <TextInput.Icon
                          icon="calendar"
                          onPress={() =>
                            setShowDatePicker({
                              field: field.name as any,
                              visible: true,
                            })
                          }
                        />
                      }
                    />
                  </TouchableOpacity>

                  {showDatePicker.visible &&
                    showDatePicker.field === field.name && (
                      <DateTimePicker
                        value={dateValue || new Date()}
                        mode="date"
                        display={Platform.OS === "ios" ? "spinner" : "default"}
                        onChange={handleDateChange}
                      />
                    )}

                  {errors[field.name as keyof typeof errors] && (
                    <Text style={styles.errorText}>
                      {errors[field.name as keyof typeof errors]}
                    </Text>
                  )}
                </View>
              );
            }
            return null;
          })}
        {isEditMode &&
          editTenantFields.map((field) => {
            if (
              field.type === FieldType.Text ||
              field.type === FieldType.Number
            ) {
              return (
                <View key={field.name} style={styles.inputContainer}>
                  <TextInput
                    label={field.label}
                    value={String(
                      addTenantData[field.name as keyof AddTenantType] || "",
                    )}
                    keyboardType={
                      field.type === FieldType.Number ? "numeric" : "default"
                    }
                    onChangeText={(text) => {
                      setAddTenantData((prev) => ({
                        ...prev,
                        [field.name]:
                          field.type === FieldType.Number
                            ? text === ""
                              ? ""
                              : Number(text)
                            : text,
                      }));
                      if (errors[field.name as keyof typeof errors]) {
                        setErrors((prev) => ({
                          ...prev,
                          [field.name]: undefined,
                        }));
                      }
                    }}
                    error={!!errors[field.name as keyof typeof errors]}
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
                  {errors[field.name as keyof typeof errors] && (
                    <Text style={styles.errorText}>
                      {errors[field.name as keyof typeof errors]}
                    </Text>
                  )}
                </View>
              );
            } else if (field.type === FieldType.Date) {
              const dateValue = addTenantData[
                field.name as keyof AddTenantType
              ] as Date | undefined;
              return (
                <View key={field.name} style={styles.inputContainer}>
                  <TouchableOpacity
                    onPress={() =>
                      setShowDatePicker({
                        field: field.name as any,
                        visible: true,
                      })
                    }
                  >
                    <TextInput
                      label={field.label}
                      value={dateValue ? dateValue.toLocaleDateString() : ""}
                      editable={false}
                      style={styles.textInput}
                      contentStyle={styles.textInputContent}
                      error={!!errors[field.name as keyof typeof errors]}
                      theme={{
                        colors: {
                          primary: "#2F61D5",
                          onSurfaceVariant: "#6B7280",
                          error: "#FF4444",
                        },
                      }}
                      right={
                        <TextInput.Icon
                          icon="calendar"
                          onPress={() =>
                            setShowDatePicker({
                              field: field.name as any,
                              visible: true,
                            })
                          }
                        />
                      }
                    />
                  </TouchableOpacity>

                  {showDatePicker.visible &&
                    showDatePicker.field === field.name && (
                      <DateTimePicker
                        value={dateValue || new Date()}
                        mode="date"
                        display={Platform.OS === "ios" ? "spinner" : "default"}
                        onChange={handleDateChange}
                      />
                    )}

                  {errors[field.name as keyof typeof errors] && (
                    <Text style={styles.errorText}>
                      {errors[field.name as keyof typeof errors]}
                    </Text>
                  )}
                </View>
              );
            }
            return null;
          })}

        {/* Lease Agreement Section - Only shown in Edit Mode */}
        {isEditMode && initialData?.leaseConnectionId && (
          <LeaseAgreementSection
            connectionId={initialData.leaseConnectionId}
            currentStatus={leaseSigningStatus}
            documentUrl={initialData.leaseDocumentUrl}
            onStatusChange={handleLeaseStatusChange}
          />
        )}

        <View style={styles.buttonContainer}>
          <Button
            mode="contained"
            style={styles.button}
            labelStyle={styles.buttonLabel}
            onPress={handleSubmit}
            contentStyle={styles.buttonContent}
            loading={isLoading}
            disabled={isLoading}
          >
            {initialData ? "Update Tenant" : "Add Tenant"}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddTenantForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: verticalScale(20), // Extra padding at bottom for better scrolling
  },
  inputContainer: {
    marginBottom: verticalScale(24),
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    fontSize: moderateScale(16),
  },
  textInputContent: {
    paddingVertical: verticalScale(4),
  },
  errorText: {
    color: "#FF4444",
    fontSize: moderateScale(12),
    marginVertical: verticalScale(4),
    marginLeft: scale(4),
  },
  buttonContainer: {
    marginBottom: verticalScale(20),
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: moderateScale(12),
  },
  buttonContent: {
    paddingVertical: verticalScale(14),
  },
  buttonLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
