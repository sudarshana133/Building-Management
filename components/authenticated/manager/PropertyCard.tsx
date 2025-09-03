import { theme } from "@/styles/theme";
import {
  Entypo,
  FontAwesome,
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button, Card, Surface } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import ImageCarousel from "../shared/ImageCarousel";

interface PropertyCardProps {
  propertyName: string;
  propertyType: string;
  propertyAddress: string;
  propertyImages: string[] | number[];
  propertyUnits: number;
  propertyTenants: number;
  numberOfBedrooms: number;
  numberOfBathrooms: number;
  sqaureFeet: number;
  onViewDetails: () => void;
}

const PropertyCard = ({
  propertyName,
  propertyType,
  propertyAddress,
  propertyImages,
  propertyUnits,
  propertyTenants,
  numberOfBedrooms,
  numberOfBathrooms,
  sqaureFeet,
  onViewDetails,
}: PropertyCardProps) => {
  const cardItems = [
    {
      icon: <Entypo name="tools" size={moderateScale(18)} color="#666" />,
      text: "Maintenance",
      onPress: () => {
        router.push("/maintenance");
      },
    },
    {
      icon: (
        <MaterialIcons name="message" size={moderateScale(18)} color="#666" />
      ),
      text: "Messages",
      onPress: () => {
        router.push("/messages");
      },
    },
    {
      icon: (
        <Ionicons
          name="document-text-outline"
          size={moderateScale(18)}
          color="#666"
        />
      ),
      text: "Documents",
      onPress: () => {
        router.push("/documents");
      },
    },
  ];

  const renderFeatureItem = (
    icon: keyof typeof MaterialCommunityIcons.glyphMap,
    value: number,
    label: string
  ) => (
    <View style={styles.featureItem}>
      <MaterialCommunityIcons
        name={icon}
        size={moderateScale(20)}
        color="#666"
      />
      <Text style={styles.featureValue}>{value}</Text>
      <Text style={styles.featureLabel}>{label}</Text>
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
          <Text style={styles.propertyAddress}>{propertyAddress}</Text>
        </View>
        {propertyImages.length > 0 && (
          <View style={styles.imageSection}>
            <ImageCarousel images={propertyImages} />
          </View>
        )}
        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <FontAwesome size={moderateScale(16)} name="home" color="#666" />
            <Text style={styles.statValue}>{propertyUnits}</Text>
            <Text style={styles.statLabel}>Units</Text>
          </View>
          <View style={styles.statItem}>
            <FontAwesome6 size={moderateScale(16)} name="users" color="#666" />
            <Text style={styles.statValue}>{propertyTenants}</Text>
            <Text style={styles.statLabel}>Tenants</Text>
          </View>
        </View>
        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {cardItems.map((cardItem, index) => (
            <TouchableOpacity
              key={index}
              onPress={cardItem.onPress}
              style={styles.actionButton}
            >
              <Surface style={styles.actionSurface}>
                {cardItem.icon}
                <Text style={styles.actionText} numberOfLines={1}>
                  {cardItem.text}
                </Text>
              </Surface>
            </TouchableOpacity>
          ))}
        </View>
        {/* Features Section */}
        <Surface style={styles.featuresContainer}>
          {renderFeatureItem("bed", numberOfBedrooms, "Bed Room")}
          {renderFeatureItem("shower", numberOfBathrooms, "Bath rooms")}
          {renderFeatureItem("ruler-square", sqaureFeet, "sq ft")}
        </Surface>
        {/* View Details Button */}
        <Button
          mode="contained"
          onPress={onViewDetails}
          style={styles.viewDetailsButton}
          contentStyle={styles.viewDetailsContent}
          labelStyle={styles.viewDetailsLabel}
        >
          View Details
        </Button>
      </Card.Content>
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
  propertyAddress: {
    fontSize: moderateScale(12),
    color: "#95a5a6",
  },
  imageSection: {
    marginBottom: verticalScale(12),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(12),
    paddingHorizontal: scale(8),
  },
  statItem: {
    alignItems: "center",
    flexDirection: "row",
  },
  statValue: {
    fontSize: moderateScale(16),
    fontWeight: "bold",
    color: "#2c3e50",
    marginLeft: scale(6),
    marginRight: scale(4),
  },
  statLabel: {
    fontSize: moderateScale(12),
    color: "#666",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(12),
    gap: scale(8),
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
    justifyContent: "space-around",
    paddingVertical: verticalScale(12),
    backgroundColor: "white",
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(12),
    elevation: 0,
  },
  featureItem: {
    alignItems: "center",
    flex: 1,
  },
  featureValue: {
    fontSize: moderateScale(14),
    fontWeight: "bold",
    color: "#000",
    marginTop: verticalScale(4),
  },
  featureLabel: {
    fontSize: moderateScale(10),
    color: "#000",
    textAlign: "center",
    fontWeight: "500",
    marginTop: verticalScale(2),
  },
  viewDetailsButton: {
    borderRadius: moderateScale(8),
    backgroundColor: theme.colors.backgroundColor,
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
