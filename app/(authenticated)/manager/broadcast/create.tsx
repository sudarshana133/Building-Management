import { createBroadcast } from "@/api/broadcast";
import {
  BroadcastPriority,
  BroadcastTargetType,
  CreateBroadcastRequest,
} from "@/api/broadcast/types";
import { getProperties } from "@/api/manager/property";
import { getTenants } from "@/api/manager/tenant";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ActivityIndicator, Text, TextInput } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

interface TenantOption {
  id: string;
  name: string;
  email: string;
}

interface PropertyOption {
  id: string;
  name: string;
}

const PRIORITY_OPTIONS = [
  { value: BroadcastPriority.INFO, label: "Info", color: theme.colors.info },
  {
    value: BroadcastPriority.WARNING,
    label: "Warning",
    color: theme.colors.warning,
  },
  {
    value: BroadcastPriority.URGENT,
    label: "Urgent",
    color: theme.colors.error,
  },
];

const TARGET_OPTIONS = [
  {
    value: BroadcastTargetType.ALL_TENANTS,
    label: "All Tenants",
    icon: "people",
  },
  {
    value: BroadcastTargetType.SPECIFIC_PROPERTY,
    label: "Specific Property",
    icon: "business",
  },
  {
    value: BroadcastTargetType.MULTIPLE_TENANTS,
    label: "Select Tenants",
    icon: "person-add",
  },
];

export default function CreateBroadcast() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [priority, setPriority] = useState<BroadcastPriority>(
    BroadcastPriority.INFO,
  );
  const [targetType, setTargetType] = useState<BroadcastTargetType>(
    BroadcastTargetType.ALL_TENANTS,
  );
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    null,
  );
  const [selectedTenantIds, setSelectedTenantIds] = useState<string[]>([]);
  const [actionUrl, setActionUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  ); // Default 7 days
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [tenants, setTenants] = useState<TenantOption[]>([]);
  const [properties, setProperties] = useState<PropertyOption[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchOptions();
  }, []);

  const fetchOptions = async () => {
    try {
      const [tenantsRes, propertiesRes] = await Promise.all([
        getTenants(),
        getProperties(),
      ]);

      if (tenantsRes.data) {
        setTenants(
          tenantsRes.data.map((t: any) => ({
            id: t.tenantId,
            name: t.tenantName,
            email: t.tenantEmail,
          })),
        );
      }

      if (propertiesRes.data) {
        setProperties(
          propertiesRes.data.map((p: any) => ({
            id: p.id,
            name: p.name,
          })),
        );
      }
    } catch (error) {
      console.error("Failed to fetch options:", error);
    } finally {
      setLoadingOptions(false);
    }
  };

  const toggleTenantSelection = (tenantId: string) => {
    setSelectedTenantIds((prev) =>
      prev.includes(tenantId)
        ? prev.filter((id) => id !== tenantId)
        : [...prev, tenantId],
    );
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setExpiresAt(selectedDate);
    }
  };

  const validateForm = (): boolean => {
    if (!title.trim()) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Please enter a title",
      });
      return false;
    }
    if (!content.trim()) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Please enter message content",
      });
      return false;
    }
    if (content.length > 2000) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Content cannot exceed 2000 characters",
      });
      return false;
    }
    if (expiresAt <= new Date()) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Expiration date must be in the future",
      });
      return false;
    }
    if (
      targetType === BroadcastTargetType.SPECIFIC_PROPERTY &&
      !selectedPropertyId
    ) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Please select a property",
      });
      return false;
    }
    if (
      (targetType === BroadcastTargetType.SINGLE_TENANT ||
        targetType === BroadcastTargetType.MULTIPLE_TENANTS) &&
      selectedTenantIds.length === 0
    ) {
      ToastHelper.warning({
        title: "Validation error",
        message: "Please select at least one tenant",
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const request: CreateBroadcastRequest = {
        title: title.trim(),
        content: content.trim(),
        priority,
        targetType,
        expiresAt: expiresAt.toISOString(),
      };

      if (targetType === BroadcastTargetType.SPECIFIC_PROPERTY) {
        request.targetPropertyId = selectedPropertyId!;
      }

      if (
        targetType === BroadcastTargetType.SINGLE_TENANT ||
        targetType === BroadcastTargetType.MULTIPLE_TENANTS
      ) {
        request.targetTenantIds = selectedTenantIds;
      }

      if (actionUrl.trim()) {
        request.actionUrl = actionUrl.trim();
      }

      await createBroadcast(request);
      ToastHelper.success({
        title: "Success",
        message: "Broadcast message created successfully",
      });
      router.back();
    } catch (error: any) {
      ToastHelper.error({
        title: "Error",
        message: error.message || "Failed to create broadcast",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loadingOptions) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <View style={styles.section}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              mode="outlined"
              value={title}
              onChangeText={setTitle}
              placeholder="Enter message title"
              maxLength={255}
              style={styles.input}
              outlineColor={theme.colors.backgroundColor}
              activeOutlineColor={theme.colors.primary}
            />
          </View>

          {/* Content */}
          <View style={styles.section}>
            <Text style={styles.label}>Message *</Text>
            <TextInput
              mode="outlined"
              value={content}
              onChangeText={setContent}
              placeholder="Enter your message..."
              multiline
              numberOfLines={5}
              maxLength={2000}
              style={[styles.input, styles.textArea]}
              outlineColor={theme.colors.backgroundColor}
              activeOutlineColor={theme.colors.primary}
            />
            <Text style={styles.charCount}>{content.length}/2000</Text>
          </View>

          {/* Priority */}
          <View style={styles.section}>
            <Text style={styles.label}>Priority *</Text>
            <View style={styles.optionsRow}>
              {PRIORITY_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.priorityOption,
                    priority === option.value && {
                      borderColor: option.color,
                      borderWidth: 2,
                    },
                  ]}
                  onPress={() => setPriority(option.value)}
                >
                  <View
                    style={[
                      styles.priorityDot,
                      { backgroundColor: option.color },
                    ]}
                  />
                  <Text
                    style={[
                      styles.priorityLabel,
                      priority === option.value && {
                        color: option.color,
                        fontWeight: "600",
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Target Type */}
          <View style={styles.section}>
            <Text style={styles.label}>Send To *</Text>
            {TARGET_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.targetOption,
                  targetType === option.value && styles.targetOptionSelected,
                ]}
                onPress={() => {
                  setTargetType(option.value);
                  setSelectedPropertyId(null);
                  setSelectedTenantIds([]);
                }}
              >
                <Ionicons
                  name={option.icon as any}
                  size={scale(20)}
                  color={
                    targetType === option.value
                      ? theme.colors.primary
                      : theme.colors.secondaryTextColor
                  }
                />
                <Text
                  style={[
                    styles.targetLabel,
                    targetType === option.value && styles.targetLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
                {targetType === option.value && (
                  <Ionicons
                    name="checkmark-circle"
                    size={scale(20)}
                    color={theme.colors.primary}
                    style={{ marginLeft: "auto" }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Property Selection */}
          {targetType === BroadcastTargetType.SPECIFIC_PROPERTY && (
            <View style={styles.section}>
              <Text style={styles.label}>Select Property *</Text>
              {properties.length === 0 ? (
                <Text style={styles.emptyText}>No properties available</Text>
              ) : (
                properties.map((property) => (
                  <TouchableOpacity
                    key={property.id}
                    style={[
                      styles.selectionItem,
                      selectedPropertyId === property.id &&
                        styles.selectionItemSelected,
                    ]}
                    onPress={() => setSelectedPropertyId(property.id)}
                  >
                    <Text
                      style={[
                        styles.selectionText,
                        selectedPropertyId === property.id &&
                          styles.selectionTextSelected,
                      ]}
                    >
                      {property.name}
                    </Text>
                    {selectedPropertyId === property.id && (
                      <Ionicons
                        name="checkmark-circle"
                        size={scale(18)}
                        color={theme.colors.primary}
                      />
                    )}
                  </TouchableOpacity>
                ))
              )}
            </View>
          )}

          {/* Tenant Selection */}
          {(targetType === BroadcastTargetType.SINGLE_TENANT ||
            targetType === BroadcastTargetType.MULTIPLE_TENANTS) && (
            <View style={styles.section}>
              <Text style={styles.label}>
                Select Tenant
                {targetType === BroadcastTargetType.MULTIPLE_TENANTS
                  ? "s"
                  : ""}{" "}
                *
              </Text>
              {tenants.length === 0 ? (
                <Text style={styles.emptyText}>No tenants available</Text>
              ) : (
                tenants.map((tenant) => {
                  const isSelected = selectedTenantIds.includes(tenant.id);
                  return (
                    <TouchableOpacity
                      key={tenant.id}
                      style={[
                        styles.selectionItem,
                        isSelected && styles.selectionItemSelected,
                      ]}
                      onPress={() => {
                        if (targetType === BroadcastTargetType.SINGLE_TENANT) {
                          setSelectedTenantIds([tenant.id]);
                        } else {
                          toggleTenantSelection(tenant.id);
                        }
                      }}
                    >
                      <View>
                        <Text
                          style={[
                            styles.selectionText,
                            isSelected && styles.selectionTextSelected,
                          ]}
                        >
                          {tenant.name}
                        </Text>
                        <Text style={styles.selectionSubtext}>
                          {tenant.email}
                        </Text>
                      </View>
                      {isSelected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={scale(18)}
                          color={theme.colors.primary}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          )}

          {/* Expiration Date */}
          <View style={styles.section}>
            <Text style={styles.label}>Expires On *</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons
                name="calendar-outline"
                size={scale(20)}
                color={theme.colors.primary}
              />
              <Text style={styles.dateText}>{formatDate(expiresAt)}</Text>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={expiresAt}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={handleDateChange}
                minimumDate={new Date(Date.now() + 24 * 60 * 60 * 1000)}
              />
            )}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              submitting && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <>
                <Ionicons name="send" size={scale(18)} color="#fff" />
                <Text style={styles.submitButtonText}>Send Broadcast</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    padding: scale(16),
    paddingBottom: scale(40),
  },
  section: {
    marginBottom: verticalScale(20),
  },
  label: {
    fontSize: scale(14),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: verticalScale(8),
  },
  input: {
    backgroundColor: theme.colors.surface,
    fontSize: scale(14),
  },
  textArea: {
    minHeight: scale(120),
    textAlignVertical: "top",
    paddingVertical: scale(12),
  },
  charCount: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    textAlign: "right",
    marginTop: scale(4),
  },
  optionsRow: {
    flexDirection: "row",
    gap: scale(10),
  },
  priorityOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: scale(12),
    paddingHorizontal: scale(12),
    backgroundColor: theme.colors.surface,
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    gap: scale(6),
  },
  priorityDot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
  },
  priorityLabel: {
    fontSize: scale(13),
    color: theme.colors.onSurface,
  },
  targetOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(14),
    paddingHorizontal: scale(14),
    backgroundColor: theme.colors.surface,
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    marginBottom: verticalScale(8),
    gap: scale(12),
  },
  targetOptionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.infoBackground,
  },
  targetLabel: {
    fontSize: scale(14),
    color: theme.colors.onSurface,
  },
  targetLabelSelected: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  selectionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: scale(12),
    paddingHorizontal: scale(14),
    backgroundColor: theme.colors.surface,
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    marginBottom: verticalScale(6),
  },
  selectionItemSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.infoBackground,
  },
  selectionText: {
    fontSize: scale(14),
    color: theme.colors.onSurface,
  },
  selectionTextSelected: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  selectionSubtext: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    marginTop: scale(2),
  },
  emptyText: {
    fontSize: scale(13),
    color: theme.colors.secondaryTextColor,
    fontStyle: "italic",
    padding: scale(12),
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(14),
    paddingHorizontal: scale(14),
    backgroundColor: theme.colors.surface,
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    gap: scale(10),
  },
  dateText: {
    fontSize: scale(14),
    color: theme.colors.onSurface,
  },
  helpText: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    marginTop: scale(4),
    fontStyle: "italic",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
    paddingVertical: scale(16),
    borderRadius: scale(12),
    marginTop: verticalScale(10),
    gap: scale(10),
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: scale(16),
    fontWeight: "600",
  },
});
