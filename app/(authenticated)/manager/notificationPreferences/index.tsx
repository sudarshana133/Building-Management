import { notificationPreferences } from "@/constants/manager/NotificationPreferenceItems";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ToggleButton } from "react-native-paper";
import { scale } from "react-native-size-matters";

const NotificationPreferences = () => {
  // State to track which notifications are enabled
  const [notificationStates, setNotificationStates] = useState<{
    [key: string]: boolean;
  }>({
    "New Features & Updates": true,
    "Messages & Replies": true,
    "Lease Renewal Alerts": false,
    "Rent Reminders": true,
    "Maintenance Updates": false,
  });

  // Single function to handle all notification toggles
  const handleNotificationToggle = (notificationType: string) => {
    setNotificationStates((prev) => {
      const newState = !prev[notificationType];
      console.log(
        `${notificationType} notification ${newState ? "enabled" : "disabled"}`
      );

      return {
        ...prev,
        [notificationType]: newState,
      };
    });
  };

  return (
    <ScrollView style={styles.container}>
      {notificationPreferences.map((notificationPreference) => (
        <View
          key={notificationPreference.title}
          style={styles.notificationItem}
        >
          <View style={styles.contentContainer}>
            <View style={styles.iconContainer}>
              {notificationPreference.icon}
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{notificationPreference.title}</Text>
              <Text style={styles.subtitle}>
                {notificationPreference.subTitle}
              </Text>
            </View>
          </View>
          <ToggleButton
            icon={
              notificationStates[notificationPreference.title]
                ? "toggle-switch"
                : "toggle-switch-off"
            }
            value={notificationPreference.title}
            status={
              notificationStates[notificationPreference.title]
                ? "checked"
                : "unchecked"
            }
            onPress={() =>
              handleNotificationToggle(notificationPreference.title)
            }
            iconColor={
              notificationStates[notificationPreference.title]
                ? "#25265E"
                : "#9CA3AF"
            }
            style={{
              backgroundColor: "transparent",
              marginRight: scale(15),
            }}
            size={scale(42)}
            rippleColor="transparent"
          />
        </View>
      ))}
    </ScrollView>
  );
};

export default NotificationPreferences;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: scale(16),
    paddingTop: scale(20),
  },
  notificationItem: {
    marginBottom: scale(12),
    paddingVertical: scale(20),
    paddingHorizontal: scale(20),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  contentContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    marginRight: scale(16),
    width: scale(24),
    height: scale(24),
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: scale(4),
  },
  subtitle: {
    fontSize: scale(14),
    color: "#6B7280",
    lineHeight: scale(20),
  },
});
