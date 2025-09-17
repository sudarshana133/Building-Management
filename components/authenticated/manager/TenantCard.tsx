import { theme } from "@/styles/theme";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface TenantCardProps {
  tenantId: string;
  image: string | number | null;
  tenantName: string;
  unitName: string;
  propertyAddress: string;
  leaseStartDate: Date;
  leaseEndDate: Date;
  rentAmount: number;
  paidOn?: Date | null;
  onDelete: (tenantId: string) => void;
  onEdit: (tenantId: string) => void;
  onViewDetails?: (tenantId: string) => void;
}

const TenantCard = ({
  tenantId,
  image,
  tenantName,
  unitName,
  propertyAddress,
  leaseStartDate,
  leaseEndDate,
  rentAmount,
  paidOn,
  onDelete,
  onEdit,
  onViewDetails,
}: TenantCardProps) => {
  // Format date to readable string
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}/month`;
  };

  // Right action component for edit and delete
  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value + 160 }], // Adjusted for two buttons
      };
    });

    return (
      <Reanimated.View style={[styles.rightActionContainer, styleAnimation]}>
        {/* Edit Button */}
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(tenantId)}
          activeOpacity={0.7}
        >
          <MaterialIcons name="edit" size={scale(20)} color="white" />
        </TouchableOpacity>

        {/* Delete Button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(tenantId)}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={scale(20)} color="white" />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };

  return (
    <GestureHandlerRootView>
      <ReanimatedSwipeable
        containerStyle={styles.swipeableContainer}
        friction={2}
        enableTrackpadTwoFingerGesture
        rightThreshold={40}
        renderRightActions={RightAction}
      >
        <View style={styles.tenantCard}>
          {/* Profile Section */}
          <View style={styles.profileSection}>
            {image ? (
              <View style={styles.profileImageContainer}>
                <Image
                  source={typeof image === "string" ? { uri: image } : image}
                  style={styles.profileImage}
                  resizeMode="cover"
                />
              </View>
            ) : (
              <View style={styles.profileImageContainer}>
                <Image
                  source={require("@/assets/images/profile.png")}
                  style={styles.profileImage}
                  resizeMode="cover"
                />
              </View>
            )}

            <View style={styles.profileInfo}>
              <Text style={styles.tenantName}>{tenantName}</Text>
              <Text style={styles.address}>
                {unitName}, {propertyAddress}
              </Text>
            </View>
          </View>

          {/* Details Section */}
          <View style={styles.detailsSection}>
            {/* Lease Duration */}
            <View style={styles.detailRow}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={scale(16)}
                  color="#666666"
                />
              </View>
              <Text style={styles.detailText}>
                {formatDate(leaseStartDate)} - {formatDate(leaseEndDate)}
              </Text>
            </View>

            {/* Rent Amount */}
            <View style={styles.detailRow}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="people-outline"
                  size={scale(16)}
                  color="#666666"
                />
              </View>
              <Text style={styles.detailText}>
                {formatCurrency(rentAmount)}
              </Text>
            </View>

            {/* Paid Date */}
            <View style={styles.viewDetailContainer}>
              {paidOn ? (
                <View style={styles.paidOnContainer}>
                  <Text style={styles.paidOnText}>
                    Paid On:{" "}
                    <Text style={styles.paidOnDate}>{formatDate(paidOn)}</Text>
                  </Text>
                </View>
              ) : (
                <View style={styles.paidOnContainer}>
                  <Text style={styles.paidOnText}>
                    Paid On: <Text style={styles.paidOnDate}>N/A</Text>
                  </Text>
                </View>
              )}
              {onViewDetails && (
                <TouchableOpacity
                  style={styles.viewDetailsButton}
                  onPress={() => onViewDetails(tenantId)}
                >
                  <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ReanimatedSwipeable>
    </GestureHandlerRootView>
  );
};

export default TenantCard;

const styles = StyleSheet.create({
  swipeableContainer: {
    marginHorizontal: scale(16),
    marginVertical: verticalScale(8),
  },
  tenantCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: scale(12),
    padding: scale(16),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  profileImageContainer: {
    marginRight: scale(12),
  },
  profileImage: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    backgroundColor: "#F0F0F0",
  },
  profileInfo: {
    flex: 1,
  },
  tenantName: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#1D1D1F",
    marginBottom: verticalScale(2),
  },
  address: {
    fontSize: moderateScale(14),
    color: "#8E8E93",
    fontWeight: "400",
  },
  viewDetailsButton: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
  },
  viewDetailsText: {
    fontSize: moderateScale(14),
    color: theme.colors.primary,
    fontWeight: "500",
  },
  detailsSection: {
    paddingTop: verticalScale(8),
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  iconContainer: {
    width: scale(20),
    marginRight: scale(8),
    alignItems: "center",
  },
  detailText: {
    fontSize: moderateScale(14),
    color: "#1D1D1F",
    fontWeight: "500",
  },
  paidOnContainer: {
    marginTop: verticalScale(4),
  },
  paidOnText: {
    fontSize: moderateScale(12),
    color: "#8E8E93",
    fontWeight: "400",
  },
  paidOnDate: {
    color: "#1D1D1F",
    fontWeight: "500",
  },
  rightActionContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: scale(160), // Width for two buttons
  },
  editButton: {
    backgroundColor: theme.colors.primary,
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    justifyContent: "center",
    alignItems: "center",
    marginRight: scale(8),
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    justifyContent: "center",
    alignItems: "center",
    marginLeft: scale(8),
    shadowColor: "#FF3B30",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  viewDetailContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(12),
  },
});
