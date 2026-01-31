import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Card, Surface, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Props {
  landlord: {
    name: string;
    email: string;
    phoneNumber: string;
    avatar: string | null;
  };
}

export const LandlordCard: React.FC<Props> = ({ landlord }) => {
  return (
    <>
      <Card.Title title="Landlord Details" titleStyle={styles.cardTitle} />
      <Surface style={styles.featuresContainer}>
        {landlord.avatar && (
          <Avatar.Image
            size={moderateScale(40)}
            source={{ uri: landlord.avatar }}
          />
        )}
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{landlord.name}</Text>
          <Text style={styles.contactEmail}>{landlord.email}</Text>
          <Text style={styles.contactPhone}>{landlord.phoneNumber}</Text>
        </View>
      </Surface>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: theme.colors.primary,
    marginTop: scale(8),
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(16),
    backgroundColor: "#f8f9fa",
    marginHorizontal: scale(16),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(16),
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
});
