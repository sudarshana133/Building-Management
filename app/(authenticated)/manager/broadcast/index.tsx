import {
  deleteBroadcast,
  expireBroadcast,
  getManagerBroadcasts,
} from "@/api/broadcast";
import { BroadcastMessage } from "@/api/broadcast/types";
import { theme } from "@/styles/theme";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, router } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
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

export default function BroadcastList() {
  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBroadcasts = async () => {
    try {
      const res = await getManagerBroadcasts();
      if (res.data) {
        setBroadcasts(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch broadcasts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchBroadcasts();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchBroadcasts();
  };

  const handleExpire = (broadcast: BroadcastMessage) => {
    Alert.alert(
      "Expire Broadcast",
      "Are you sure you want to expire this broadcast? Tenants will no longer see it.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Expire",
          style: "destructive",
          onPress: async () => {
            try {
              await expireBroadcast(broadcast.id);
              setBroadcasts((prev) =>
                prev.map((b) =>
                  b.id === broadcast.id ? { ...b, isActive: false } : b
                )
              );
            } catch (error) {
              Alert.alert("Error", "Failed to expire broadcast");
            }
          },
        },
      ]
    );
  };

  const handleDelete = (broadcast: BroadcastMessage) => {
    Alert.alert(
      "Delete Broadcast",
      "Are you sure you want to delete this broadcast? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteBroadcast(broadcast.id);
              setBroadcasts((prev) => prev.filter((b) => b.id !== broadcast.id));
            } catch (error) {
              Alert.alert("Error", "Failed to delete broadcast");
            }
          },
        },
      ]
    );
  };

  const getPriorityColor = (priority: string) => {
    return PRIORITY_COLORS[priority as keyof typeof PRIORITY_COLORS] || theme.colors.info;
  };

  const getPriorityBgColor = (priority: string) => {
    return PRIORITY_BG_COLORS[priority as keyof typeof PRIORITY_BG_COLORS] || theme.colors.infoBackground;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTargetLabel = (broadcast: BroadcastMessage) => {
    switch (broadcast.targetType) {
      case "SINGLE_TENANT":
        return "1 Tenant";
      case "MULTIPLE_TENANTS":
        return `${broadcast.totalRecipients} Tenants`;
      case "SPECIFIC_PROPERTY":
        return broadcast.targetPropertyName || "Property";
      case "ALL_TENANTS":
        return "All Tenants";
      default:
        return "Unknown";
    }
  };

  const renderBroadcast = ({ item }: { item: BroadcastMessage }) => {
    const priorityColor = getPriorityColor(item.priority);
    const priorityBgColor = getPriorityBgColor(item.priority);
    const isInactive = !item.isActive || item.isExpired;

    return (
      <View style={[styles.card, isInactive && styles.inactiveCard]}>
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={[styles.priorityBadge, { backgroundColor: priorityBgColor }]}>
            <Text style={[styles.priorityText, { color: priorityColor }]}>
              {item.priority}
            </Text>
          </View>
          <View style={styles.statusBadge}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isInactive ? theme.colors.secondaryTextColor : theme.colors.success },
              ]}
            />
            <Text style={styles.statusText}>
              {isInactive ? "Expired" : "Active"}
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        {/* Content Preview */}
        <Text style={styles.content} numberOfLines={2}>
          {item.content}
        </Text>

        {/* Target Info */}
        <View style={styles.targetRow}>
          <MaterialCommunityIcons
            name="account-group"
            size={scale(16)}
            color={theme.colors.secondaryTextColor}
          />
          <Text style={styles.targetText}>{getTargetLabel(item)}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.totalRecipients}</Text>
            <Text style={styles.statLabel}>Sent</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.readCount}</Text>
            <Text style={styles.statLabel}>Read</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.dismissedCount}</Text>
            <Text style={styles.statLabel}>Dismissed</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.cardFooter}>
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>Expires:</Text>
            <Text style={styles.dateValue}>{formatDate(item.expiresAt)}</Text>
          </View>

          <View style={styles.actions}>
            {!isInactive && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleExpire(item)}
              >
                <Ionicons name="time-outline" size={scale(18)} color={theme.colors.warning} />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleDelete(item)}
            >
              <Ionicons name="trash-outline" size={scale(18)} color={theme.colors.error} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons
        name="bullhorn-outline"
        size={scale(60)}
        color={theme.colors.secondaryTextColor}
      />
      <Text style={styles.emptyTitle}>No Broadcasts Yet</Text>
      <Text style={styles.emptyText}>
        Create your first broadcast message to send announcements to your tenants.
      </Text>
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => router.push("/(authenticated)/manager/broadcast/create")}
      >
        <Ionicons name="add" size={scale(20)} color="#fff" />
        <Text style={styles.createButtonText}>Create Broadcast</Text>
      </TouchableOpacity>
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
        data={broadcasts}
        renderItem={renderBroadcast}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />

      {broadcasts.length > 0 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push("/(authenticated)/manager/broadcast/create")}
        >
          <Ionicons name="add" size={scale(28)} color="#fff" />
        </TouchableOpacity>
      )}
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
    paddingBottom: scale(80),
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: theme.colors.backgroundColor,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  inactiveCard: {
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  priorityBadge: {
    paddingVertical: scale(4),
    paddingHorizontal: scale(10),
    borderRadius: scale(12),
  },
  priorityText: {
    fontSize: scale(10),
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  statusDot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
  },
  statusText: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  },
  title: {
    fontSize: scale(16),
    fontWeight: "600",
    color: theme.colors.onSurface,
    marginBottom: verticalScale(6),
    lineHeight: scale(22),
  },
  content: {
    fontSize: scale(13),
    color: theme.colors.secondaryTextColor,
    lineHeight: scale(18),
    marginBottom: verticalScale(10),
  },
  targetRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    marginBottom: verticalScale(12),
  },
  targetText: {
    fontSize: scale(12),
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(12),
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.backgroundColor,
    marginBottom: verticalScale(12),
  },
  stat: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: scale(18),
    fontWeight: "700",
    color: theme.colors.onSurface,
  },
  statLabel: {
    fontSize: scale(10),
    color: theme.colors.secondaryTextColor,
    marginTop: scale(2),
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    backgroundColor: theme.colors.backgroundColor,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  dateLabel: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
  },
  dateValue: {
    fontSize: scale(11),
    color: theme.colors.onSurface,
    fontWeight: "500",
  },
  actions: {
    flexDirection: "row",
    gap: scale(8),
  },
  actionButton: {
    padding: scale(8),
    backgroundColor: theme.colors.subtleBackground,
    borderRadius: scale(8),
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
    marginBottom: verticalScale(24),
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    paddingVertical: scale(12),
    paddingHorizontal: scale(20),
    borderRadius: scale(12),
    gap: scale(8),
  },
  createButtonText: {
    color: "#fff",
    fontSize: scale(14),
    fontWeight: "600",
  },
  fab: {
    position: "absolute",
    right: scale(20),
    bottom: scale(20),
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
