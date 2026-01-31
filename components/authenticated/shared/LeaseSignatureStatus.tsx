import {
  LeaseSigningStatus,
  getLeaseSigningStatusColor,
  getLeaseSigningStatusDisplayName,
} from "@/api/docusign/types";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface LeaseSignatureStatusProps {
  status: LeaseSigningStatus | null | undefined;
  compact?: boolean;
  showIcon?: boolean;
}

const getStatusIcon = (
  status: LeaseSigningStatus | null | undefined
): keyof typeof MaterialCommunityIcons.glyphMap => {
  if (!status) return "file-document-outline";

  switch (status) {
    case "DRAFT":
      return "file-edit-outline";
    case "SENT":
      return "send";
    case "DELIVERED":
      return "email-open";
    case "SIGNED":
      return "file-check-outline";
    case "DECLINED":
      return "file-remove-outline";
    case "EXPIRED":
      return "clock-alert-outline";
    case "VOIDED":
      return "file-cancel-outline";
    default:
      return "file-document-outline";
  }
};

const LeaseSignatureStatus: React.FC<LeaseSignatureStatusProps> = ({
  status,
  compact = false,
  showIcon = true,
}) => {
  const color = getLeaseSigningStatusColor(status);
  const displayName = getLeaseSigningStatusDisplayName(status);
  const iconName = getStatusIcon(status);

  if (compact) {
    return (
      <View style={[styles.compactContainer, { backgroundColor: color + "20" }]}>
        {showIcon && (
          <MaterialCommunityIcons
            name={iconName}
            size={moderateScale(14)}
            color={color}
            style={styles.compactIcon}
          />
        )}
        <Text style={[styles.compactText, { color }]}>{displayName}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.badge, { backgroundColor: color + "20" }]}>
        {showIcon && (
          <MaterialCommunityIcons
            name={iconName}
            size={moderateScale(20)}
            color={color}
            style={styles.icon}
          />
        )}
        <Text style={[styles.statusText, { color }]}>{displayName}</Text>
      </View>
    </View>
  );
};

export default LeaseSignatureStatus;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  icon: {
    marginRight: scale(6),
  },
  statusText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  compactContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  compactIcon: {
    marginRight: scale(4),
  },
  compactText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
  },
});
