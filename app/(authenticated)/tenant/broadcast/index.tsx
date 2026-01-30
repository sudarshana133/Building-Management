import {
  dismissMessage,
  getAllMessagesForTenant,
  markMessageAsRead,
} from "@/api/broadcast";
import { TenantBroadcastMessage } from "@/api/broadcast/types";
import { theme } from "@/styles/theme";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, router } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const PRIORITY_COLORS = {
  INFO: theme.colors.info,
  WARNING: theme.colors.warning,
  URGENT: theme.colors.error,
};

const PRIORITY_BG_COLORS = {
  INFO: theme.colors.infoBackground,
  WARNING: theme.colors.warningBackground,
  URGENT: theme.colors.errorBackground,
};

export default function BroadcastHistory() {
  const [messages, setMessages] = useState<TenantBroadcastMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMessages = async () => {
    try {
      const res = await getAllMessagesForTenant();
      if (res.data) {
        setMessages(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchMessages();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchMessages();
  };

  const handleMarkAsRead = async (messageId: string) => {
    try {
      await markMessageAsRead(messageId);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, isRead: true } : msg
        )
      );
    } catch (error) {
      console.error("Failed to mark message as read:", error);
    }
  };

  const handleDismiss = async (messageId: string) => {
    try {
      await dismissMessage(messageId);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, isDismissed: true } : msg
        )
      );
    } catch (error) {
      console.error("Failed to dismiss message:", error);
    }
  };

  const handleCardPress = (message: TenantBroadcastMessage) => {
    if (!message.isRead) {
      handleMarkAsRead(message.id);
    }
    if (message.actionUrl) {
      router.push(message.actionUrl as any);
    }
  };

  const getPriorityColor = (priority: string) => {
    return PRIORITY_COLORS[priority as keyof typeof PRIORITY_COLORS] || theme.colors.info;
  };

  const getPriorityBgColor = (priority: string) => {
    return PRIORITY_BG_COLORS[priority as keyof typeof PRIORITY_BG_COLORS] || theme.colors.infoBackground;
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return "alert-circle";
      case "WARNING":
        return "alert";
      default:
        return "information-circle";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date();
  };

  const renderMessage = ({ item }: { item: TenantBroadcastMessage }) => {
    const priorityColor = getPriorityColor(item.priority);
    const priorityBgColor = getPriorityBgColor(item.priority);
    const expired = isExpired(item.expiresAt);
    const inactive = item.isDismissed || expired;

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => handleCardPress(item)}
        style={[
          styles.card,
          { borderLeftColor: priorityColor },
          inactive && styles.inactiveCard,
        ]}
      >
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={[styles.priorityBadge, { backgroundColor: priorityBgColor }]}>
            <Ionicons
              name={getPriorityIcon(item.priority) as any}
              size={scale(12)}
              color={priorityColor}
            />
            <Text style={[styles.priorityText, { color: priorityColor }]}>
              {item.priority}
            </Text>
          </View>

          <View style={styles.statusBadges}>
            {!item.isRead && !inactive && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>Unread</Text>
              </View>
            )}
            {item.isDismissed && (
              <View style={styles.dismissedBadge}>
                <Text style={styles.dismissedText}>Dismissed</Text>
              </View>
            )}
            {expired && !item.isDismissed && (
              <View style={styles.expiredBadge}>
                <Text style={styles.expiredText}>Expired</Text>
              </View>
            )}
          </View>
        </View>

        {/* Title */}
        <Text style={[styles.title, !item.isRead && !inactive && styles.unreadTitle]} numberOfLines={2}>
          {item.title}
        </Text>

        {/* Content */}
        <Text style={styles.content} numberOfLines={3}>
          {item.content}
        </Text>

        {/* Footer */}
        <View style={styles.cardFooter}>
          <View style={styles.managerInfo}>
            <View style={styles.managerAvatar}>
              <MaterialCommunityIcons
                name="account"
                size={scale(14)}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.managerName} numberOfLines={1}>
              {item.managerName}
            </Text>
          </View>
          <Text style={styles.timestamp}>{formatDate(item.createdAt)}</Text>
        </View>

        {/* Actions */}
        {!inactive && (
          <View style={styles.actionsRow}>
            {!item.isRead && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleMarkAsRead(item.id)}
              >
                <Ionicons name="checkmark" size={scale(16)} color={theme.colors.primary} />
                <Text style={styles.actionText}>Mark as Read</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.actionButton, styles.dismissButton]}
              onPress={() => handleDismiss(item.id)}
            >
              <Ionicons name="close" size={scale(16)} color={theme.colors.secondaryTextColor} />
              <Text style={[styles.actionText, styles.dismissText]}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons
        name="email-open-outline"
        size={scale(60)}
        color={theme.colors.secondaryTextColor}
      />
      <Text style={styles.emptyTitle}>No Messages</Text>
      <Text style={styles.emptyText}>
        You don't have any messages from your property manager yet.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: scale(16),
    paddingBottom: scale(40),
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderLeftWidth: scale(4),
    borderColor: theme.colors.backgroundColor,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  inactiveCard: {
    opacity: 0.6,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  priorityBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(3),
    paddingHorizontal: scale(8),
    borderRadius: scale(10),
    gap: scale(4),
  },
  priorityText: {
    fontSize: scale(9),
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statusBadges: {
    flexDirection: "row",
    gap: scale(6),
  },
  unreadBadge: {
    backgroundColor: theme.colors.primary,
    paddingVertical: scale(2),
    paddingHorizontal: scale(8),
    borderRadius: scale(8),
  },
  unreadText: {
    fontSize: scale(9),
    fontWeight: "600",
    color: "#fff",
  },
  dismissedBadge: {
    backgroundColor: theme.colors.subtleBackground,
    paddingVertical: scale(2),
    paddingHorizontal: scale(8),
    borderRadius: scale(8),
  },
  dismissedText: {
    fontSize: scale(9),
    fontWeight: "500",
    color: theme.colors.secondaryTextColor,
  },
  expiredBadge: {
    backgroundColor: theme.colors.errorBackground,
    paddingVertical: scale(2),
    paddingHorizontal: scale(8),
    borderRadius: scale(8),
  },
  expiredText: {
    fontSize: scale(9),
    fontWeight: "500",
    color: theme.colors.error,
  },
  title: {
    fontSize: scale(15),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: verticalScale(6),
    lineHeight: scale(20),
  },
  unreadTitle: {
    fontWeight: "700",
    color: theme.colors.primary,
  },
  content: {
    fontSize: scale(13),
    color: theme.colors.secondaryTextColor,
    lineHeight: scale(18),
    marginBottom: verticalScale(12),
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: scale(10),
    borderTopWidth: 1,
    borderTopColor: theme.colors.backgroundColor,
  },
  managerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    flex: 1,
  },
  managerAvatar: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(11),
    backgroundColor: theme.colors.infoBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  managerName: {
    fontSize: scale(11),
    color: theme.colors.onSurface,
    fontWeight: "500",
    flex: 1,
  },
  timestamp: {
    fontSize: scale(10),
    color: theme.colors.secondaryTextColor,
  },
  actionsRow: {
    flexDirection: "row",
    gap: scale(10),
    marginTop: verticalScale(12),
    paddingTop: verticalScale(10),
    borderTopWidth: 1,
    borderTopColor: theme.colors.backgroundColor,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(8),
    paddingHorizontal: scale(12),
    backgroundColor: theme.colors.infoBackground,
    borderRadius: scale(8),
    gap: scale(4),
  },
  dismissButton: {
    backgroundColor: theme.colors.subtleBackground,
  },
  actionText: {
    fontSize: scale(12),
    fontWeight: "500",
    color: theme.colors.primary,
  },
  dismissText: {
    color: theme.colors.secondaryTextColor,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: verticalScale(80),
    paddingHorizontal: scale(32),
  },
  emptyTitle: {
    fontSize: scale(18),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  emptyText: {
    fontSize: scale(14),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    lineHeight: scale(20),
  },
});
