import AddTenantForm from "@/components/authenticated/manager/AddTenantForm";
import { theme } from "@/styles/theme";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { scale } from "react-native-size-matters";

const AddTenant = () => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text variant="titleLarge">Add Tenant</Text>
        <Text variant="bodyMedium" style={styles.description}>
          Set up your property to start managing tenants.
        </Text>
      </View>
      <AddTenantForm />
    </View>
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
});
