import {
  Entypo,
  FontAwesome6,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import { JSX } from "react";

export interface NotificationPreference {
  icon: JSX.Element;
  title: string;
  subTitle: string;
}
export const notificationPreferences: NotificationPreference[] = [
  {
    icon: <MaterialIcons name="smartphone" size={24} color="black" />,
    title: "New Features & Updates",
    subTitle: "Learn about new features",
  },
  {
    icon: <FontAwesome6 name="message" size={24} color="black" />,
    title: "Messages & Replies",
    subTitle: "New message or broadcast",
  },
  {
    icon: <Ionicons name="receipt-outline" size={24} color="black" />,
    title: "Lease Renewal Alerts",
    subTitle: "Lease expiry or renewal dates",
  },
  {
    icon: <MaterialIcons name="schedule" size={24} color="black" />,
    title: "Rent Reminders",
    subTitle: "Payment due date alerts",
  },
  {
    icon: <Entypo name="tools" size={24} color="black" />,
    title: "Maintenance Updates",
    subTitle: "Service request status",
  },
];
