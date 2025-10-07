import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { StyleSheet, Text, View } from "react-native";
import { Button, Card, Surface } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import ImageCarousel from "../shared/ImageCarousel";

interface PropertyCardProps {
  propertyName: string;
  propertyType: string;
  propertyAddress: string;
  propertyImages: string[] | number[];
  propertyUnits: number;
  vacantUnits: number | null;
  occupiedUnits: number | null;
  underMaintenanceUnits: number | null;
  onViewDetails: () => void;
  onAddUnitClick: () => void;
}

const PropertyCard = ({
  propertyName,
  propertyType,
  propertyAddress,
  propertyImages,
  propertyUnits,
  vacantUnits,
  occupiedUnits,
  underMaintenanceUnits,
  onViewDetails,
  onAddUnitClick,
}: PropertyCardProps) => {
  const renderFeatureItem = (
    value: number | null,
    label: string,
    icon?: keyof typeof MaterialCommunityIcons.glyphMap
  ) => (
    <View style={styles.featureItem}>
      <Text style={styles.featureLabel}>{label}</Text>
      <View style={styles.featureValueContainer}>
        <MaterialCommunityIcons
          name={icon}
          size={moderateScale(14)}
          color="#666"
        />
        <Text style={styles.featureValue}>{value ? value : "N/A"}</Text>
      </View>
    </View>
  );

  return (
    <Card style={styles.card} elevation={2}>
      <Card.Content style={styles.cardContent}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.propertyName}>{propertyName}</Text>
          <Text style={styles.propertyType}>
            {propertyType.slice(0, 1).toUpperCase() + propertyType.slice(1)}
          </Text>
          <View style={styles.propertyAddressContainer}>
            <EvilIcons name="location" size={scale(14)} color="black" />
            <Text style={styles.propertyAddress}>{propertyAddress}</Text>
          </View>
        </View>
        {propertyImages.length > 0 && (
          <View style={styles.imageSection}>
            <ImageCarousel images={propertyImages} />
          </View>
        )}
        {/* Features Section */}
        <Surface style={styles.featuresContainer}>
          {renderFeatureItem(propertyUnits, "Total Units")}
          {renderFeatureItem(occupiedUnits, "Occupied")}
          {renderFeatureItem(vacantUnits, "Vacant")}
          {renderFeatureItem(
            underMaintenanceUnits,
            "Under maintenance",
            "tools"
          )}
        </Surface>
      </Card.Content>
      <Card.Actions style={styles.actionsContainer}>
        <Button
          mode="outlined"
          icon="plus"
          onPress={onAddUnitClick}
          style={styles.viewDetailsButton}
        >
          Add Unit
        </Button>
        <Button
          mode="outlined"
          icon="chart-line-variant"
          onPress={onViewDetails}
          style={styles.viewDetailsButton}
        >
          View Details
        </Button>
      </Card.Actions>
    </Card>
  );
};

export default PropertyCard;

const styles = StyleSheet.create({
  card: {
    margin: scale(12),
    borderRadius: moderateScale(12),
    backgroundColor: "#ffffff",
  },
  cardContent: {
    padding: scale(12),
  },
  header: {
    marginBottom: verticalScale(12),
  },
  propertyName: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: verticalScale(2),
  },
  propertyType: {
    fontSize: moderateScale(12),
    color: "#95a5a6",
    marginBottom: verticalScale(1),
  },
  propertyAddressContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  propertyAddress: {
    fontSize: moderateScale(12),
    color: "#95a5a6",
  },
  imageSection: {
    marginBottom: verticalScale(12),
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: verticalScale(12),
    paddingHorizontal: scale(16),
  },
  actionButton: {
    flex: 1,
  },
  actionSurface: {
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(6),
    backgroundColor: theme.colors.backgroundColor,
    borderRadius: moderateScale(8),
    elevation: 0,
  },
  actionText: {
    fontSize: moderateScale(10),
    color: "#2c3e50",
    marginTop: verticalScale(4),
    textAlign: "center",
    fontWeight: "500",
  },
  featuresContainer: {
    flexDirection: "row",
    flexWrap: "wrap", // Allow items to wrap to the next line
    justifyContent: "center", // Center items horizontally
    paddingVertical: verticalScale(12),
    backgroundColor: "white",
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(12),
    elevation: 0,
  },
  featureItem: {
    alignItems: "center",
    width: "50%",
    marginBottom: verticalScale(12),
  },
  featureValue: {
    fontSize: moderateScale(14),
    fontWeight: "bold",
    color: "#000",
  },
  featureLabel: {
    fontSize: moderateScale(13),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    fontWeight: "500",
    marginTop: verticalScale(2),
  },
  featureValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(4),
    marginTop: verticalScale(4),
  },
  viewDetailsButton: {
    borderRadius: moderateScale(8),
    flex: 1,
  },
  viewDetailsContent: {
    paddingVertical: verticalScale(2),
  },
  viewDetailsLabel: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: theme.colors.primary,
  },
});
