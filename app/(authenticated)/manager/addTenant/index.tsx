import AddTenantForm from "@/components/authenticated/manager/AddTenantForm";
import { theme } from "@/styles/theme";
import { AddTenantType } from "@/types/shared/tenant";
import { useNavigation } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { moderateScale, scale } from "react-native-size-matters";

const AddTenant = () => {
  const params = useLocalSearchParams();
  const navigation = useNavigation();
  const [initialData, setInitialData] = useState<AddTenantType | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isEditMode = !!params.tenantId;
  const initialTenantId = isEditMode ? params.tenantId : null;

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <Text style={styles.headerName}>
          {isEditMode ? "Edit Tenant" : "Add Tenant"}
        </Text>
      ),
      headerTitleAlign: "left",
    });
  }, [isEditMode]);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      // TODO -> get the tenant details from the api
      try {
        if (initialTenantId) {
          await new Promise((resolve) =>
            setTimeout(() => {
              setInitialData({
                tenant: "Tenant 1",
                unit: "Unit 1",
                leaseId: "Lease 1",
                leaseStartDate: new Date(),
                leaseEndDate: new Date(),
                paymentFrequency: 1,
                rentAmount: 1000,
                securityDeposit: 500,
              });
              resolve(null);
            }, 1000)
          );
        } else {
          setInitialData(null);
        }
      } catch (error) {
        setInitialData(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [isEditMode]);

  if (isLoading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={theme.colors.primary} size={"large"} />
      </View>
    );

  const renderContennt = () => (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text variant="titleLarge">
          {initialTenantId ? "Edit Tenant" : "Add Tenant"}
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          Set up your property to start managing tenants.
        </Text>
      </View>
      <AddTenantForm initialData={initialData} />
    </View>
  );
  return Platform.OS === "ios" ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      {renderContennt()}
    </KeyboardAvoidingView>
  ) : (
    renderContennt()
  );
};

export default AddTenant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB", // or your app's background color
    padding: scale(16),
  },
  textContainer: {
    marginTop: scale(12),
    display: "flex",
    flexDirection: "column",
    gap: scale(4),
  },
  description: {
    color: theme.colors.secondary,
    marginTop: scale(5),
    marginBottom: scale(20),
  },
  headerName: {
    fontSize: moderateScale(20),
  },
});
