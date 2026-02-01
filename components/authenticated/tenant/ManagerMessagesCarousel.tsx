import {
  dismissMessage,
  getActiveMessagesForTenant,
  markMessageAsRead,
} from "@/api/broadcast";
import { TenantBroadcastMessage } from "@/api/broadcast/types";
import { theme } from "@/styles/theme";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, router } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const { width: screenWidth } = Dimensions.get("window");
const CARD_MARGIN = scale(16);
const CARD_WIDTH = screenWidth - CARD_MARGIN * 2;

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

export default function ManagerMessagesCarousel() {
  const [messages, setMessages] = useState<TenantBroadcastMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const flatListRef = useRef<FlatList<TenantBroadcastMessage>>(null);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const fetchMessages = async () => {
        setLoading(true);
        try {
          const res = await getActiveMessagesForTenant();
          if (!isCancelled && res.data) {
            setMessages(res.data);
          }
        } catch {
          if (!isCancelled) {
            setMessages([]);
          }
        } finally {
          if (!isCancelled) setLoading(false);
        }
      };
      fetchMessages();
      return () => {
        isCancelled = true;
      };
    }, [])
  );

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
      setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
    } catch (error) {
      console.error("Failed to dismiss message:", error);
    }
  };

  const handleCardPress = (message: TenantBroadcastMessage) => {
    if (!message.isRead) {
      handleMarkAsRead(message.id);
    }
    if (message.actionUrl) {
      // Handle deep link navigation
      router.push(message.actionUrl as any);
    }
  };

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index!);
      }
    },
    []
  );

  const getTimeDifference = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Unknown time";

    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) {
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    } else if (diffInHours > 0) {
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    } else {
      return "Just now";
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

  const renderMessage = ({ item }: { item: TenantBroadcastMessage }) => {
    const priorityColor = getPriorityColor(item.priority);
    const priorityBgColor = getPriorityBgColor(item.priority);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => handleCardPress(item)}
        style={[styles.card, { borderLeftColor: priorityColor }]}
      >
        {/* Header with priority badge and dismiss button */}
        <View style={styles.headerRow}>
          <View style={[styles.priorityBadge, { backgroundColor: priorityBgColor }]}>
            <Ionicons
              name={getPriorityIcon(item.priority) as any}
              size={scale(14)}
              color={priorityColor}
            />
            <Text style={[styles.priorityText, { color: priorityColor }]}>
              {item.priority}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.dismissButton}
            onPress={() => handleDismiss(item.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close" size={scale(18)} color={theme.colors.secondaryTextColor} />
          </TouchableOpacity>
        </View>

        {/* Title and unread indicator */}
        <View style={styles.titleRow}>
          {!item.isRead && <View style={styles.unreadDot} />}
          <Text style={[styles.title, !item.isRead && styles.unreadTitle]} numberOfLines={2}>
            {item.title}
          </Text>
        </View>

        {/* Content preview */}
        <Text style={styles.content} numberOfLines={2}>
          {item.content}
        </Text>

        {/* Footer with manager info and timestamp */}
        <View style={styles.footerRow}>
          <View style={styles.managerInfo}>
            <View style={styles.managerAvatar}>
              <MaterialCommunityIcons
                name="account"
                size={scale(16)}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.managerName} numberOfLines={1}>
              {item.managerName}
            </Text>
          </View>
          <Text style={styles.timestamp}>{getTimeDifference(item.createdAt)}</Text>
        </View>

        {/* Action URL indicator */}
        {item.actionUrl && (
          <View style={styles.actionIndicator}>
            <Text style={styles.actionText}>Tap to view</Text>
            <Ionicons name="chevron-forward" size={scale(12)} color={theme.colors.primary} />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderPaginationDots = () =>
    messages.length > 1 ? (
      <View style={styles.paginationContainer}>
        {messages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    ) : null;

  // Don't show anything if no messages
  if (!loading && messages.length === 0) {
    return null;
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.headerSection}>
          <MaterialCommunityIcons
            name="bullhorn-outline"
            size={scale(20)}
            color={theme.colors.primary}
          />
          <Text style={styles.sectionTitle}>Manager Messages</Text>
        </View>
        <View style={[styles.card, styles.loadingCard]}>
          <Text style={styles.loadingText}>Loading messages...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <MaterialCommunityIcons
          name="bullhorn-outline"
          size={scale(20)}
          color={theme.colors.primary}
        />
        <Text style={styles.sectionTitle}>Manager Messages</Text>
        <TouchableOpacity
          style={styles.viewAllButton}
          onPress={() => router.push("/(authenticated)/tenant/broadcast" as any)}
        >
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        decelerationRate={Platform.OS === "ios" ? "fast" : 0.98}
        snapToInterval={CARD_WIDTH}
        snapToAlignment="start"
        contentContainerStyle={{ paddingHorizontal: CARD_MARGIN }}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 65 }}
        keyExtractor={(item) => item.id}
        getItemLayout={(_, index) => ({
          length: CARD_WIDTH,
          offset: CARD_WIDTH * index,
          index,
        })}
        style={styles.carousel}
      />
      {renderPaginationDots()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  headerSection: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: CARD_MARGIN,
    marginBottom: verticalScale(12),
    gap: scale(8),
  },
  sectionTitle: {
    fontSize: scale(16),
    fontWeight: "bold",
    color: theme.colors.primary,
    flex: 1,
  },
  viewAllButton: {
    marginRight: CARD_MARGIN,
    paddingVertical: scale(4),
    paddingHorizontal: scale(8),
  },
  viewAllText: {
    fontSize: scale(12),
    color: theme.colors.primary,
    fontWeight: "600",
  },
  carousel: {
    flexGrow: 0,
  },
  card: {
    width: CARD_WIDTH,
    alignSelf: "center",
    borderRadius: moderateScale(14),
    backgroundColor: theme.colors.surface,
    padding: scale(16),
    minHeight: scale(160),
    borderLeftWidth: scale(4),
    borderColor: theme.colors.backgroundColor,
    borderWidth: 1,
    shadowColor: "#DEE3F1",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: scale(6),
  },
  loadingCard: {
    justifyContent: "center",
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  priorityBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(4),
    paddingHorizontal: scale(8),
    borderRadius: scale(12),
    gap: scale(4),
  },
  priorityText: {
    fontSize: scale(10),
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  dismissButton: {
    padding: scale(4),
    backgroundColor: theme.colors.subtleBackground,
    borderRadius: scale(12),
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(6),
    gap: scale(6),
  },
  unreadDot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: theme.colors.primary,
    marginTop: scale(5),
  },
  title: {
    fontSize: scale(15),
    fontWeight: "600",
    color: theme.colors.onSurface,
    flex: 1,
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
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: theme.colors.backgroundColor,
    paddingTop: scale(10),
  },
  managerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    flex: 1,
  },
  managerAvatar: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    backgroundColor: theme.colors.infoBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  managerName: {
    fontSize: scale(12),
    color: theme.colors.onSurface,
    fontWeight: "500",
    flex: 1,
  },
  timestamp: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
  },
  actionIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: scale(8),
    gap: scale(2),
  },
  actionText: {
    fontSize: scale(11),
    color: theme.colors.primary,
    fontWeight: "500",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(10),
    gap: scale(6),
  },
  dot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
  },
  activeDot: {
    backgroundColor: theme.colors.primary,
  },
  inactiveDot: {
    backgroundColor: theme.colors.secondaryTextColor,
    opacity: 0.5,
  },
  loadingText: {
    fontSize: scale(12),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
  },
});
