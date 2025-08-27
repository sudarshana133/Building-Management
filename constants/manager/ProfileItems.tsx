import {
  AntDesign,
  FontAwesome6,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Route, router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { JSX } from "react";

export interface ProfileItem {
  icon: JSX.Element;
  title: string;
  type: "navigation" | "dialog";
  onClick: () => void;
  route?: string;
  dialogConfig?: {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => void;
  };
}

// Helper functions for different action types
const handleNavigation = (route: string) => {
  router.push(route as Route);
};

// Updated to work with custom modal
export const createProfileItems = (
  showCustomModal: (config: any) => void
): ProfileItem[] => [
  {
    icon: <AntDesign name="contacts" size={24} color="black" />,
    title: "Personal Information",
    type: "navigation",
    route: "ContactInfo",
    onClick: () => handleNavigation("/(authenticated)/manager/personalInfo"),
  },
  {
    icon: <Ionicons name="notifications-outline" size={24} color="black" />,
    title: "Notifications",
    type: "navigation",
    route: "NotificationSettings",
    onClick: () =>
      handleNavigation("/(authenticated)/manager/notificationPreferences"),
  },
  {
    icon: <FontAwesome6 name="file-shield" size={24} color="black" />,
    title: "Privacy Policy",
    type: "dialog",
    onClick: () => handleNavigation("/(authenticated)/manager/privacyPolicy"),
  },
  {
    icon: <MaterialIcons name="logout" size={24} color="black" />,
    title: "Logout",
    type: "dialog",
    dialogConfig: {
      title: "Logout",
      message: "Are you sure you want to Logout From this Account?",
      confirmText: "Logout",
      cancelText: "Cancel",
    },
    onClick: () => {
      showCustomModal({
        title: "Logout",
        description: "Are you sure you want to Logout From this Account?",
        confirmText: "Logout",
        cancelText: "Cancel",
        onConfirm: async () => {
          await Promise.all([
            SecureStore.deleteItemAsync("accessToken"),
            SecureStore.deleteItemAsync("refreshToken"),
          ]);
          router.replace("/(not-authenticated)");
        },
      });
    },
  },
];
