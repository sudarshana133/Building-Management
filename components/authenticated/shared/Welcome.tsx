import { getProfile } from "@/api/auth";
import { ProfileData } from "@/api/auth/types";
import Skeleton from "@/components/ui/Skeleton";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Avatar, Badge, IconButton, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface WelcomeProps {
  notifications?: number;
  imageUrl?: string;
  isNotificationIconRequired?: boolean;
  onClick?: () => void;
}

export default function Welcome({
  notifications = 0,
  imageUrl,
  isNotificationIconRequired = true,
  onClick,
}: WelcomeProps) {
  const [user, setUser] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const res = await getProfile();
        setUser(res);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <Skeleton
          width={scale(48)}
          height={scale(48)}
          borderRadius={scale(24)}
          animated
        />
      ) : (
        <Avatar.Image
          size={scale(48)}
          source={
            imageUrl
              ? { uri: imageUrl }
              : require("@/assets/images/dummy/avatar.png")
          }
        />
      )}

      <View style={styles.textContainer}>
        {isLoading ? (
          <>
            {/* Skeleton for Name */}
            <Skeleton
              width={scale(120)}
              height={moderateScale(20)}
              borderRadius={moderateScale(4)}
              animated
              style={{ marginBottom: verticalScale(6) }}
            />
            {/* Skeleton for Email */}
            <Skeleton
              width={scale(180)}
              height={moderateScale(14)}
              borderRadius={moderateScale(4)}
              animated
            />
          </>
        ) : (
          <>
            <Text variant="titleMedium" style={styles.name}>
              Hey! {`${user?.firstName} ${user?.lastName}`}
            </Text>
            <Text variant="labelSmall" style={styles.email}>
              {user?.email}
            </Text>
          </>
        )}
      </View>

      {isLoading ? null : isNotificationIconRequired ? (
        <Pressable
          style={styles.notificationContainer}
          onPress={() => {
            if (onClick) {
              onClick();
              return;
            }
            router.push("/(authenticated)/tenant/notifications");
          }}
        >
          <IconButton
            icon="bell"
            size={scale(24)}
            iconColor="#2F61D5"
            containerColor="#E0E6F8"
            style={styles.bell}
          />
          {notifications > 0 && (
            <Badge style={styles.badge}>{notifications}</Badge>
          )}
        </Pressable>
      ) : null}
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
