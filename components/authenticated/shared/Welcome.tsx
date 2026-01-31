import { getProfile } from "@/api/auth";
import { ProfileData } from "@/api/auth/types";
import AsyncImage from "@/components/ui/AsyncImage";
import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Badge, Button, IconButton, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface WelcomeProps {
  notifications?: number;
  imageUrl?: string;
  isNotificationIconRequired?: boolean;
  onClick?: () => void;
  onProfileIconClick?: () => void;
}

export default function Welcome({
  notifications = 0,
  imageUrl,
  isNotificationIconRequired = true,
  onClick,
  onProfileIconClick,
}: WelcomeProps) {
  const [user, setUser] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      setHasError(false);

      const profileData = await getProfile();

      if (profileData) {
        setUser(profileData);
        setHasError(false);
      } else {
        // getProfile returned null, indicating an error occurred
        setUser(null);
        setHasError(true);
      }
    } catch (err) {
      // This catch is for any unexpected errors
      console.error("Unexpected error in fetchProfile:", err);
      setUser(null);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      let isCancelled = false;

      const loadProfile = async () => {
        try {
          setIsLoading(true);
          setHasError(false);

          const profileData = await getProfile();

          if (!isCancelled) {
            if (profileData) {
              setUser(profileData);
              setHasError(false);
            } else {
              setUser(null);
              setHasError(true);
            }
          }
        } catch (err) {
          if (!isCancelled) {
            console.error("Unexpected error in loadProfile:", err);
            setUser(null);
            setHasError(true);
          }
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };

      loadProfile();

      return () => {
        isCancelled = true;
      };
    }, []),
  );

  // Error state UI - only for non-auth errors since 401s are handled by handleAuthenticationFailure
  if (hasError && !isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text variant="titleMedium" style={styles.errorText}>
            Unable to load profile
          </Text>
          <Text variant="bodySmall" style={styles.errorSubText}>
            Please check your connection and try again
          </Text>
          <Button
            mode="text"
            onPress={fetchProfile}
            style={styles.retryButton}
            labelStyle={styles.retryButtonText}
          >
            Retry
          </Button>
        </View>
        {isNotificationIconRequired && (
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
              iconColor={theme.colors.primary}
              containerColor={theme.colors.infoBackground}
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
        <Pressable
          style={{
            width: scale(48),
            height: scale(48),
            borderRadius: scale(24),
            overflow: "hidden",
            backgroundColor: "#f0f0f0", // fallback background
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={onProfileIconClick}
        >
          <AsyncImage
            image={
              user?.profileImageUrl?.trim()
                ? { uri: user.profileImageUrl }
                : require("@/assets/images/profile.png")
            }
            style={{
              width: scale(48),
              height: scale(48),
              borderRadius: scale(24),
            }}
            resizeMode="cover"
          />
        </Pressable>
      )}

      <View style={styles.textContainer}>
        {isLoading ? (
          <>
            <Skeleton
              width={scale(120)}
              height={moderateScale(20)}
              borderRadius={moderateScale(4)}
              animated
              style={{ marginBottom: verticalScale(6) }}
            />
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

      {!isLoading && isNotificationIconRequired && (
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
            iconColor={theme.colors.primary}
            containerColor={theme.colors.infoBackground}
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
  errorText: {
    color: "#D32F2F",
    fontSize: moderateScale(14),
    fontWeight: "500",
  },
  errorSubText: {
    color: "#757575",
    fontSize: moderateScale(12),
    marginTop: verticalScale(2),
  },
  retryButton: {
    alignSelf: "flex-start",
    marginTop: verticalScale(8),
  },
  retryButtonText: {
    fontSize: moderateScale(12),
    color: theme.colors.primary,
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
