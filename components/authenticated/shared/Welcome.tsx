import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Avatar, Badge, IconButton, Text } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";

interface WelcomeProps {
  name: string;
  email: string;
  notifications?: number;
  imageUrl?: string;
  isNotificationIconRequired?: boolean;
}

export default function Welcome({
  name,
  email,
  notifications = 0,
  imageUrl,
  isNotificationIconRequired = true,
}: WelcomeProps) {
  return (
    <View style={styles.container}>
      <Avatar.Image
        size={scale(48)}
        source={
          imageUrl
            ? { uri: imageUrl }
            : require("@/assets/images/dummy/avatar.png")
        }
      />
      <View style={styles.textContainer}>
        <Text variant="titleMedium" style={styles.name}>
          Hey! {name}
        </Text>
        <Text variant="labelSmall" style={styles.email}>
          {email}
        </Text>
      </View>

      {isNotificationIconRequired && (
        <Pressable
          style={styles.notificationContainer}
          onPress={() => {
            router.push("/(authenticated)/tenant/notifications");
          }}
        >
          <IconButton
            icon="bell"
            size={scale(24)}
            iconColor="#2F61D5"
            containerColor="#E4ECFF"
            style={styles.bell}
          />
          {notifications > 0 && (
            <Badge style={styles.badge}>{notifications}</Badge>
          )}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: scale(12),
  },
  name: {
    fontWeight: "bold",
    color: "#202244",
  },
  email: {
    color: "#8A8A8E",
    marginTop: verticalScale(2),
  },
  notificationContainer: {
    position: "relative",
    marginLeft: scale(12),
  },
  bell: {
    margin: 0,
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    backgroundColor: "red",
    color: "white",
  },
});
