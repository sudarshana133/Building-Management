import { registerForPushNotificationsAsync } from "@/utils/registerForPushNotificationsAsync";
import type * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { create } from "zustand";

interface NotificationState {
    expoPushToken: string | null;
    notification: Notifications.Notification | null;
    error: Error | null;
    notificationListener: Notifications.Subscription | null;
    responseListener: Notifications.Subscription | null;

    // Actions
    setExpoPushToken: (token: string | null) => void;
    setNotification: (notification: Notifications.Notification | null) => void;
    setError: (error: Error | null) => void;
    initialize: () => Promise<void>;
    cleanup: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
    expoPushToken: null,
    notification: null,
    error: null,
    notificationListener: null,
    responseListener: null,

    setExpoPushToken: (token) => set({ expoPushToken: token }),
    setNotification: (notification) => set({ notification }),
    setError: (error) => set({ error }),

    initialize: async () => {
        // Prevent multiple initializations
        if (get().notificationListener) return;

        if (Platform.OS === "web") return;

        const Notifications = require("expo-notifications");

        try {
            const token = await registerForPushNotificationsAsync();
            set({ expoPushToken: token });
        } catch (error: any) {
            set({ error });
        }

        const notificationListener = Notifications.addNotificationReceivedListener(
            (notification: any) => {
                console.log("🔔 Notification Received: ", notification);
                set({ notification });
            },
        );

        const responseListener =
            Notifications.addNotificationResponseReceivedListener((response: any) => {
                console.log(
                    "🔔 Notification Response: ",
                    JSON.stringify(response, null, 2),
                    JSON.stringify(response.notification.request.content.data, null, 2),
                );
            });

        set({ notificationListener, responseListener });
    },

    cleanup: () => {
        const { notificationListener, responseListener } = get();

        if (notificationListener) {
            notificationListener.remove();
        }

        if (responseListener) {
            responseListener.remove();
        }

        set({ notificationListener: null, responseListener: null });
    },
}));
