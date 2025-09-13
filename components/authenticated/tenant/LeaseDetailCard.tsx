import { ApartmentData } from "@/app/(authenticated)/tenant/[leaseId]";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  Avatar,
  Card,
  Divider,
  IconButton,
  Surface,
  Text,
} from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const LeaseDetailCard = ({ data }: { data: ApartmentData }) => {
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

  const renderDetailRow = (label: string, value: string, isLast = false) => (
    <View style={[styles.detailRow, isLast && styles.lastDetailRow]}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );

  const handleMaintenancePress = () => {
    router.push(`/(authenticated)/tenant/maintenance/${data.lease.id}`);
  };

  const handleDocumentsPress = () => {
    // Navigate to documents page
    router.push(`/(authenticated)/tenant/documents/${data.lease.id}`);
  };

  return (
    <Card style={styles.card} elevation={2}>
      {/* Header Section */}
      <Card.Content style={styles.headerContent}>
        <View style={styles.headerRow}>
          <MaterialCommunityIcons
            name="office-building"
            size={moderateScale(20)}
            color="#666"
          />
          <Text style={styles.apartmentType}>
            {`${data.type[0].toUpperCase()}${data.type.slice(1).toLowerCase()}`}
          </Text>
        </View>

        <Text style={styles.apartmentName}>{data.name}</Text>

        <View style={styles.addressRow}>
          <MaterialCommunityIcons
            name="map-marker"
            size={moderateScale(16)}
            color="#666"
          />
          <Text style={styles.address}>{data.address}</Text>
        </View>

        <Text style={styles.price}>
          {data.currency} {data.rent}/{data.period}
        </Text>
      </Card.Content>

      {/* Features Section */}
      <Surface style={styles.featuresContainer}>
        {renderFeatureItem("bed", data.bedrooms, "Bed Room")}
        {renderFeatureItem("shower", data.bathrooms, "Bath rooms")}
        {renderFeatureItem("ruler-square", data.area, data.areaUnit)}
      </Surface>

      {/* Contact Section */}
      <Surface style={styles.featuresContainer}>
        {data.contact.avatar && (
          <Avatar.Image
            size={moderateScale(40)}
            source={{ uri: data.contact.avatar }}
          />
        )}
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{data.contact.name}</Text>
          <Text style={styles.contactEmail}>{data.contact.email}</Text>
          <Text style={styles.contactPhone}>{data.contact.phone}</Text>
        </View>
        <IconButton
          icon="message"
          size={moderateScale(20)}
          iconColor="#2F61D5"
          style={styles.messageButton}
        />
      </Surface>

      {/* Lease Details Section */}
      <Card.Content style={styles.sectionContent}>
        <Text style={styles.sectionTitle}>Lease Details</Text>
        {renderDetailRow("Lease ID", data.lease.id)}
        <Divider />
        {renderDetailRow("Lease Term", data.lease.term)}
        <Divider />
        {renderDetailRow("Lease Duration", data.lease.duration, true)}
      </Card.Content>

      {/* Deposit & Charges Section */}
      <Card.Content style={styles.sectionContent}>
        <Text style={styles.sectionTitle}>Deposit & Charges</Text>
        {renderDetailRow(
          "Security Deposit :",
          `$${data.charges.securityDeposit}`
        )}
        <Divider />
        {renderDetailRow(
          "Maintenance Charges :",
          `$${data.charges.maintenanceCharges}/${data.charges.maintenancePeriod}`
        )}
        <Divider />
        {renderDetailRow(
          "Utility Meter Number :",
          data.charges.utilityMeterNumber,
          true
        )}
      </Card.Content>

      <Divider />

      {/* Unit Details Section */}
      <Card.Content style={styles.sectionContent}>
        <Text style={styles.sectionTitle}>Unit Details</Text>
        {renderDetailRow("Unit ID :", data.unit.id)}
        <Divider />
        {renderDetailRow("Floor :", data.unit.floor)}
        <Divider />
        {renderDetailRow(
          "Status :",
          `${data.unit.status[0]}${data.unit.status.slice(1).toLowerCase()}`
        )}
        <Divider />
        {renderDetailRow(
          "Furnished :",
          `${data.unit.furnished[0]}${data.unit.furnished
            .slice(1)
            .toLowerCase()}`,
          true
        )}
      </Card.Content>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleMaintenancePress}
        >
          <MaterialCommunityIcons
            name="tools"
            size={moderateScale(20)}
            color="#666"
          />
          <Text style={styles.actionText}>Maintenance</Text>
        </TouchableOpacity>

        <View style={styles.actionDivider} />

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleDocumentsPress}
        >
          <MaterialCommunityIcons
            name="file-document"
            size={moderateScale(20)}
            color="#666"
          />
          <Text style={styles.actionText}>Documents</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
};

export default LeaseDetailCard;

const styles = StyleSheet.create({
  card: {
    margin: scale(16),
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
  },
  headerContent: {
    paddingBottom: verticalScale(16),
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  apartmentType: {
    fontSize: moderateScale(14),
    color: "#666",
    marginLeft: scale(8),
  },
  apartmentName: {
    fontSize: moderateScale(24),
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: verticalScale(8),
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(12),
  },
  address: {
    fontSize: moderateScale(14),
    color: "#666",
    marginLeft: scale(4),
    flex: 1,
  },
  price: {
    fontSize: moderateScale(28),
    fontWeight: "bold",
    color: "#2c3e50",
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(20),
    backgroundColor: "#f8f9fa",
    marginHorizontal: scale(16),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(16),
  },
  featureItem: {
    alignItems: "center",
    flex: 1,
  },
  featureValue: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: verticalScale(4),
  },
  featureLabel: {
    fontSize: moderateScale(12),
    color: "#666",
    marginTop: verticalScale(2),
    textAlign: "center",
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactInfo: {
    flex: 1,
    marginLeft: scale(12),
  },
  contactName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#2c3e50",
  },
  contactEmail: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: verticalScale(2),
  },
  contactPhone: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: verticalScale(2),
  },
  messageButton: {
    backgroundColor: "#f0f8ff",
    margin: 0,
  },
  sectionContent: {
    paddingVertical: verticalScale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2F61D5",
    marginBottom: verticalScale(12),
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: verticalScale(8),
  },
  lastDetailRow: {
    paddingBottom: 0,
  },
  detailLabel: {
    fontSize: moderateScale(14),
    color: "#666",
    flex: 1,
  },
  detailValue: {
    fontSize: moderateScale(14),
    color: "#2c3e50",
    fontWeight: "500",
    textAlign: "right",
  },
  bottomActions: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(16),
  },
  actionDivider: {
    width: 1,
    backgroundColor: "#eee",
  },
  actionText: {
    fontSize: moderateScale(14),
    color: "#666",
    marginLeft: scale(8),
  },
});
