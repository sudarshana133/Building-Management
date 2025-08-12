import {
  AntDesign,
  Feather,
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Route, router } from "expo-router";
import React, { JSX } from "react";
import { Alert } from "react-native";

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

const showDialog = (config: any) => {
  Alert.alert(config.title, config.message, [
    {
      text: config.cancelText || "Cancel",
      style: "cancel",
    },
    {
      text: config.confirmText || "OK",
      onPress: config.onConfirm || (() => {}),
    },
  ]);
};

export const profileItems: ProfileItem[] = [
  {
    icon: <AntDesign name="contacts" size={24} color="black" />,
    title: "Contact Information",
    type: "navigation",
    route: "ContactInfo",
    onClick: () => handleNavigation("/(authenticated)/tenant/contactInfo"),
  },
  {
    icon: <AntDesign name="lock" size={24} color="black" />,
    title: "Change Password",
    type: "navigation",
    route: "ChangePassword",
    onClick: () => handleNavigation("ChangePassword"),
  },
  {
    icon: <Ionicons name="notifications-outline" size={24} color="black" />,
    title: "Notifications",
    type: "navigation",
    route: "NotificationSettings",
    onClick: () =>
      handleNavigation("/(authenticated)/tenant/notificationPreferences"),
  },
  {
    icon: <Feather name="refresh-ccw" size={24} color="black" />,
    title: "Transaction History",
    type: "navigation",
    route: "TransactionHistory",
    onClick: () =>
      handleNavigation("/(authenticated)/tenant/transactionHistory"),
  },
  {
    icon: <FontAwesome6 name="file-shield" size={24} color="black" />,
    title: "Privacy Policy",
    type: "dialog",
    onClick: () => handleNavigation("/(authenticated)/tenant/privacyPolicy"),
  },
  {
    icon: (
      <MaterialCommunityIcons
        name="file-document-edit-outline"
        size={24}
        color="black"
      />
    ),
    title: "Terms & Conditions",
    type: "dialog",
    onClick: () =>
      handleNavigation("/(authenticated)/tenant/termsAndConditions"),
  },
  {
    icon: <MaterialIcons name="logout" size={24} color="black" />,
    title: "Logout",
    type: "dialog",
    dialogConfig: {
      title: "Logout",
      message: "Are you sure you want to Logout From this Account?",
      confirmText: "Logout",
      onConfirm: () => {
        console.log("Logging out");
      },
    },
    onClick: () => {
      showDialog({
        title: "Logout",
        message: "Are you sure you want to Logout From this Account?",
        confirmText: "Logout",
        onConfirm: () => console.log("Opening terms and conditions"),
      });
    },
  },
];
