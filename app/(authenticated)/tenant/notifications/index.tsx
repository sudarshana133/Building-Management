import NotificationCard from "@/components/authenticated/shared/NotificationCard";
import CustomModal from "@/components/ui/CustomModal";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";

interface NotificationItem {
  id: string;
  isNotificationRead: boolean;
  title: string;
  description: string;
  date: Date;
  type: "maintenance" | "payment" | "lease" | "message" | "general";
}

const Notifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState<
    string | null
  >(null);

  const notificationsData: NotificationItem[] = [
    {
      id: "1",
      isNotificationRead: false,
      title: "New Maintenance Request",
      description:
        'Tenant from Unit 204 submitted a request: "AC not working". Review and assign now.',
      date: new Date(Date.now() - 60 * 60 * 1000),
      type: "maintenance",
    },
    {
      id: "2",
      isNotificationRead: true,
      title: "Rent Payment Received",
      description:
        "15,000 received from Unit B-302 for July rent. View transaction details.",
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      type: "payment",
    },
    {
      id: "3",
      isNotificationRead: false,
      title: "Lease Ending in 30 Days",
      description:
        "Lease for Unit A-101 will expire on August 1st. Consider renewal or listing.",
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      type: "lease",
    },
    {
      id: "4",
      isNotificationRead: true,
      title: "New Message Received",
      description:
        "Tenant from Unit 502 sent you a message. Tap to view and reply.",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      type: "message",
    },
    {
      id: "5",
      isNotificationRead: true,
      title: "Maintenance Work Completed",
      description:
        "Leak repair for Unit C-103 has been marked as completed by staff.",
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      type: "maintenance",
    },
    {
      id: "6",
      isNotificationRead: true,
      title: "Profile Updated",
      description: "Your contact details were successfully updated.",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      type: "general",
    },
  ];

  useEffect(() => {
    setNotifications(notificationsData);
  }, []);

  const handleDeleteNotification = (id: string) => {
    setSelectedNotificationId(id);
    setShowModal(true);
  };

  const onConfirm = () => {
    if (selectedNotificationId) {
      // TODO -> API call to delete notification
      setNotifications((prev) =>
        prev.filter((n) => n.id !== selectedNotificationId)
      );
      setSelectedNotificationId(null);
    }
    setShowModal(false);
  };

  const renderNotificationItem = ({ item }: { item: NotificationItem }) => (
    <NotificationCard
      isNotificationRead={item.isNotificationRead}
      title={item.title}
      description={item.description}
      date={item.date}
      onDelete={() => handleDeleteNotification(item.id)}
    />
  );

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      {notifications.length > 0 ? (
        <>
          <FlatList
            data={notifications}
            renderItem={renderNotificationItem}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={renderSeparator}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />

          {showModal && (
            <CustomModal
              visible={showModal}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={onConfirm}
              onCancel={() => {
                setShowModal(false);
                setSelectedNotificationId(null);
              }}
              title="Delete Notification"
              description="Are you sure you want to delete this notification?"
            />
          )}
        </>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <EmptyStateScreen
            image={require("@/assets/images/tenant/NoNotifications.png")}
            title="No Notification Yet!"
            subtitle="When you get notifications, they'll show up here."
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  listContainer: {
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  separator: {
    height: verticalScale(8),
  },
});
