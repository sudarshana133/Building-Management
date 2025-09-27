import DropDown from "@/components/ui/DropDown";
import {
  STATUS_LABELS,
  STATUS_VALUES,
  STATUSES,
} from "@/constants/manager/Status";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { getPriorityColor, getStatusColor } from "@/utils/status";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Chip, List, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Props {
  title: string;
  category: string;
  status: STATUS;
  priority: string;
  currentStatus: STATUS;
  selectedStatus: STATUS | null;
  setSelectedStatus: React.Dispatch<React.SetStateAction<STATUS | null>>;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MaintenanceDetailHeader: React.FC<Props> = ({
  title,
  category,
  status,
  priority,
  currentStatus,
  selectedStatus,
  setSelectedStatus,
  setIsModalOpen,
}) => {
  const [statuses] = useState(STATUSES);
  const handleStatusChange = (status: string) => {
    setSelectedStatus(STATUS_VALUES[status]);
    if (status !== STATUS_LABELS[currentStatus]) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
  };

  console.log(selectedStatus);
  return (
    <View>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <List.Icon
            icon="tools"
            color={theme.colors.primary}
            style={{ marginTop: scale(5) }}
          />
          <View style={styles.headerInfo}>
            <Text variant="headlineSmall" style={styles.mainTitle}>
              {title}
            </Text>
            <Text variant="bodyMedium" style={styles.category}>
              {category}
            </Text>
          </View>
        </View>
        <View style={styles.chipContainer}>
          <Chip
            mode="flat"
            textStyle={[
              styles.statusText,
              { color: getPriorityColor(priority) },
            ]}
            style={[
              styles.statusChip,
              {
                backgroundColor: `${getPriorityColor(priority)}30`,
                marginRight: scale(8),
              },
            ]}
          >
            {priority}
          </Chip>
          <Chip
            mode="flat"
            textStyle={[styles.statusText, { color: getStatusColor(status) }]}
            style={[
              styles.statusChip,
              {
                backgroundColor: `${getStatusColor(status)}20`,
              },
            ]}
          >
            {status.replace("_", " ")}
          </Chip>
        </View>
      </View>
      <View style={{ marginBottom: scale(20) }}>
        <DropDown
          data={statuses.map((status) => STATUS_LABELS[status])}
          isSearchable={false}
          onSelecteItem={handleStatusChange}
          label="label"
          placeholder="Select Status"
          searchPlaceholder="Search Status"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  headerInfo: {
    marginLeft: scale(12),
    flex: 1,
  },
  mainTitle: {
    color: "#2c3e50",
    fontWeight: "bold",
    fontSize: moderateScale(20),
  },
  category: {
    color: "#666",
    marginTop: verticalScale(4),
    fontSize: moderateScale(14),
  },
  chipContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
});
