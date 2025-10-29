import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface LeaseSummaryErrorProps {
  errorText?: string;
}

const LeaseSummaryError: React.FC<LeaseSummaryErrorProps> = ({
  errorText = "No active leases found",
}) => (
  <View style={styles.container}>
    <Text style={styles.header}>Lease Summary</Text>
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons
            name="home-off"
            size={scale(32)} // Consistent with homepage cards
            color={theme.colors.error}
          />
        </View>
        <Text style={styles.errorTitle}>No Active Leases</Text>
        <Text style={styles.errorText}>{errorText}</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  header: {
    fontSize: scale(16), // Blue bold
    fontWeight: "bold",
    color: theme.colors.primary,
    marginBottom: verticalScale(13),
    letterSpacing: 0.1,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(12),
    shadowColor: "#DEE3F1",
    shadowOpacity: 0.11,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  content: {
    alignItems: "center",
  },
  iconBox: {
    backgroundColor: theme.colors.errorBackground,
    borderRadius: moderateScale(16),
    padding: scale(18),
    marginBottom: verticalScale(8),
    alignItems: "center",
    justifyContent: "center",
  },
  errorTitle: {
    fontSize: scale(14),
    fontWeight: "bold",
    color: theme.colors.error,
    marginBottom: verticalScale(2),
    textAlign: "center",
  },
  errorText: {
    color: theme.colors.secondaryTextColor,
    fontSize: scale(12), // Slightly lighter
    marginBottom: verticalScale(16),
    textAlign: "center",
  },
});

export default LeaseSummaryError;
