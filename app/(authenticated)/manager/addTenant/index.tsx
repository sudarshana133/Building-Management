import { getLeaseData } from "@/api/manager/tenant";
import AddTenantForm from "@/components/authenticated/manager/AddTenantForm";
import { theme } from "@/styles/theme";
import { EditTenantType } from "@/types/shared/tenant";
import { useNavigation } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { moderateScale, scale } from "react-native-size-matters";

const AddTenant = () => {
  const params = useLocalSearchParams();
  const navigation = useNavigation();
  const [initialData, setInitialData] = useState<EditTenantType | null>(null);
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
  }, [isEditMode, navigation]);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      try {
        if (initialTenantId) {
          const res = await getLeaseData(initialTenantId as string);
          const data = res.data;
          setInitialData({
            leaseStartDate: new Date(data.leaseStartDate),
            leaseEndDate: new Date(data.leaseEndDate),
            rentAmount: data.rentAmount,
            securityDeposit: data.securityDeposit,
            leaseConnectionId: data.connectionId,
          });
        } else {
          setInitialData(null);
        }
      } catch {
        setInitialData(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [isEditMode, initialTenantId]);

  if (isLoading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={theme.colors.primary} size={"large"} />
      </View>
    );

  const renderContent = () => (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text variant="titleLarge">
          {initialTenantId ? "Edit Tenant" : "Add Tenant"}
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          Set up your property to start managing tenants.
        </Text>
      </View>
      <AddTenantForm initialData={initialData} isEditMode={isEditMode} />
    </View>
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
