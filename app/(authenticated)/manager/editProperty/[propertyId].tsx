import { getPropertyDetail } from "@/api/manager/property";
import PropertyDetail from "@/components/non-authenticated/signup/manager/PropertyDetail";
import { usePropertyDetailStore } from "@/store/propertyDetailForm";
import { theme } from "@/styles/theme";
import { PropertyType } from "@/types/property";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

const EditProperty = () => {
  const { propertyId } = useLocalSearchParams<{ propertyId: string }>();
  const { setProperty, reset } = usePropertyDetailStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!propertyId) return;
      try {
        setIsLoading(true);
        const response = await getPropertyDetail(propertyId);
        const propertyData = response.data;
        // TODO -> Update the manager name once the api is ready for it
        setProperty({
          propertyName: propertyData.name,
          propertyAddress: propertyData.address,
          numberOfUnits: propertyData.totalUnits,
          propertyType: propertyData.propertyType as PropertyType,
          // propertyManagerName is not in the response, so we leave it
        });
      } catch (error) {
        console.error("Failed to fetch property details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();

    // Reset store on unmount
    return () => {
      reset();
    };
  }, [propertyId, setProperty, reset]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.componentContainer}>
        <PropertyDetail propertyId={propertyId} />
      </View>
    </ScrollView>
  );
};
export default EditProperty;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(16),
    marginTop: verticalScale(24),
  },
});
