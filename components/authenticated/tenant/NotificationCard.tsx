import { theme } from "@/styles/theme";
import { Ionicons, Octicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface NotificationCardProps {
  isNotificationRead: boolean;
  title: string;
  description: string;
  date: Date;
  onDelete: () => void;
}

const NotificationCard = ({
  isNotificationRead,
  title,
  description,
  date,
  onDelete,
}: NotificationCardProps) => {
  // Function to calculate time difference
  const getTimeDifference = (notificationDate: Date) => {
    // Add null/undefined check
    if (
      !notificationDate ||
      !(notificationDate instanceof Date) ||
      isNaN(notificationDate.getTime())
    ) {
      return "Unknown time";
    }

    const now = new Date();
    const diffInMs = now.getTime() - notificationDate.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) {
      return `${diffInDays} Day${diffInDays > 1 ? "s" : ""} ago`;
    } else if (diffInHours > 0) {
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    } else {
      return "Just now";
    }
  };

  // Right action component for delete
  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value + 80 }],
      };
    });

    return (
      <Reanimated.View style={[styles.rightActionContainer, styleAnimation]}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onDelete}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={scale(24)} color="white" />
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
        <View
          style={[
            styles.notificationCard,
            !isNotificationRead && styles.unreadCard,
          ]}
        >
          <View style={styles.leftSection}>
            <View style={styles.iconContainer}>
              <View style={styles.bellIconWrapper}>
                <Ionicons
                  name="notifications-outline"
                  size={scale(24)}
                  color={!isNotificationRead ? theme.colors.primary : "#8E8E93"}
                />
                {!isNotificationRead && (
                  <View style={styles.dotIndicator}>
                    <Octicons
                      name="dot-fill"
                      size={scale(12)}
                      color={theme.colors.primary}
                    />
                  </View>
                )}
              </View>
            </View>

            <View style={styles.contentContainer}>
              <Text
                style={[
                  styles.title,
                  !isNotificationRead && styles.unreadTitle,
                ]}
              >
                {title}
              </Text>
              <Text style={styles.description}>{description}</Text>
              <Text style={styles.timeStamp}>{getTimeDifference(date)}</Text>
            </View>
          </View>
        </View>
      </ReanimatedSwipeable>
    </GestureHandlerRootView>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  swipeableContainer: {
    marginHorizontal: scale(16),
    marginVertical: verticalScale(4),
  },
  notificationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: scale(12),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(16),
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
  unreadCard: {
    borderLeftWidth: scale(4),
    borderLeftColor: theme.colors.primary,
    backgroundColor: "#F8FBFF",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  iconContainer: {
    marginRight: scale(12),
    paddingTop: verticalScale(4),
  },
  bellIconWrapper: {
    position: "relative",
    width: scale(32),
    height: scale(32),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    borderRadius: scale(16),
  },
  dotIndicator: {
    position: "absolute",
    top: -scale(4),
    right: -scale(4),
  },
  contentContainer: {
    flex: 1,
    paddingRight: scale(8),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1D1D1F",
    marginBottom: verticalScale(4),
    lineHeight: moderateScale(20),
  },
  unreadTitle: {
    color: theme.colors.primary,
    fontWeight: "700",
  },
  description: {
    fontSize: moderateScale(14),
    color: "#666666",
    lineHeight: moderateScale(18),
    marginBottom: verticalScale(8),
  },
  timeStamp: {
    fontSize: moderateScale(12),
    color: "#8E8E93",
    fontWeight: "400",
  },
  rightActionContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: scale(80),
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF3B30",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
