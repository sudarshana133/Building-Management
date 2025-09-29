import React from "react";
import { StyleSheet, View } from "react-native";
import { List, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Props {
  type: string;
  address: string;
}

export const ApartmentInfo: React.FC<Props> = ({ type, address }) => {
  return (
    <View style={styles.apartmentSection}>
      <View style={styles.apartmentRow}>
        <List.Icon icon="office-building" color="#666" />
        <View style={styles.apartmentContent}>
          <Text style={styles.apartmentTitle}>{type}</Text>
          <Text style={styles.apartmentAddress}>{address}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  apartmentSection: {
    marginBottom: verticalScale(16),
  },
  apartmentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  apartmentContent: {
    marginLeft: scale(12),
    flex: 1,
  },
  apartmentTitle: {
    fontSize: moderateScale(16),
    color: "#2c3e50",
    fontWeight: "600",
    marginBottom: verticalScale(2),
  },
  apartmentAddress: {
    fontSize: moderateScale(14),
    color: "#666",
    lineHeight: moderateScale(20),
    marginTop: 0,
  },
});
