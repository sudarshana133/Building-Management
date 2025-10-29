import { getTenantLeases } from "@/api/tenant/leases";
import { getPaymentSummary } from "@/api/tenant/payment";
import { PaymentSummaryData } from "@/api/tenant/payment-types";
import { LeaseDetail } from "@/api/tenant/types";
import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  View,
  ViewToken,
} from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const { width: screenWidth } = Dimensions.get("window");
const CARD_MARGIN = scale(16);
const CARD_WIDTH = screenWidth - CARD_MARGIN * 2;

export default function PaymentSummaryCarousel({
  autoScrollInterval = 4000,
}: {
  autoScrollInterval?: number;
}) {
  const [leases, setLeases] = useState<LeaseDetail[]>([]);
  const [summaries, setSummaries] = useState<PaymentSummaryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const flatListRef = useRef<FlatList<PaymentSummaryData>>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;
      const fetchAllSummaries = async () => {
        setLoading(true);
        try {
          const leaseRes = await getTenantLeases();
          if (!leaseRes.data || leaseRes.data.length === 0) {
            setLeases([]);
            setSummaries([]);
            return;
          }
          setLeases(leaseRes.data);
          const results: PaymentSummaryData[] = [];
          for (const lease of leaseRes.data) {
            try {
              const summaryRes = await getPaymentSummary(lease.connectionId);
              if (summaryRes.data) results.push(summaryRes.data);
            } catch {}
          }
          if (!isCancelled) setSummaries(results);
        } catch {
          if (!isCancelled) {
            setLeases([]);
            setSummaries([]);
          }
        } finally {
          if (!isCancelled) setLoading(false);
        }
      };
      fetchAllSummaries();
      return () => {
        isCancelled = true;
      };
    }, [])
  );

  useEffect(() => {
    if (isAutoPlay && summaries.length > 1 && !loading) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % summaries.length;
          flatListRef.current?.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
          return nextIndex;
        });
      }, autoScrollInterval);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlay, summaries.length, loading, autoScrollInterval]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null)
        setCurrentIndex(viewableItems[0].index!);
    },
    []
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const renderSummary = ({ item }: { item: PaymentSummaryData }) => {
    const isPaid = item.totalPending === 0;
    const hasOverdue = item.overduePaymentsCount > 0;
    const accentColor = hasOverdue
      ? theme.colors.error
      : isPaid
      ? theme.colors.success
      : theme.colors.warning;

    const amountColor = hasOverdue
      ? theme.colors.error
      : isPaid
      ? theme.colors.success
      : theme.colors.onSurface;

    return (
      <View style={[styles.card, { borderLeftColor: accentColor }]}>
        <View style={styles.headerRow}>
          <View style={styles.leadingIcon}>
            <MaterialCommunityIcons
              name="office-building-outline"
              size={scale(22)}
              color={theme.colors.primary}
            />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.propertyTitle} numberOfLines={1}>
              {item.propertyName}
            </Text>
            <Text style={styles.unitSubtitle} numberOfLines={1}>
              {item.unitId ? item.unitId : "N/A"}
            </Text>
          </View>
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.amountDueLabel}>AMOUNT DUE</Text>
          <Text style={[styles.amountValue, { color: amountColor }]}>
            ${item.totalPending.toLocaleString()}
          </Text>
        </View>

        <View style={styles.datePill}>
          <MaterialCommunityIcons
            name="calendar"
            size={scale(16)}
            color={theme.colors.secondaryTextColor}
            style={styles.pillIcon}
          />
          <Text style={styles.duePrefix}>Due on</Text>
          <Text style={styles.dueDate}>{formatDate(item.nextDueDate)}</Text>
        </View>

        <View style={styles.statusRow}>
          {hasOverdue && (
            <View style={styles.statusIndicator}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: theme.colors.error },
                ]}
              />
              <Text style={styles.statusText}>
                {item.overduePaymentsCount} Overdue
              </Text>
            </View>
          )}
          {item.upcomingPaymentsCount > 0 && (
            <View style={styles.statusIndicator}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: theme.colors.primary },
                ]}
              />
              <Text style={styles.statusText}>
                {item.upcomingPaymentsCount} Upcoming
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderPaginationDots = () =>
    summaries.length > 1 ? (
      <View style={styles.paginationContainer}>
        {summaries.map((_, index) => (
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

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.card}>
          <Text style={styles.loadingText}>Loading payment summary…</Text>
        </View>
      </View>
    );
  }
  if (summaries.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.card}>
          <MaterialCommunityIcons
            name="calendar"
            size={scale(30)}
            color={theme.colors.secondaryTextColor}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>No Payment Summary</Text>
          <Text style={styles.emptyText}>
            Your payment information will appear here once available.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Payment Summary</Text>
      <FlatList
        ref={flatListRef}
        data={summaries}
        renderItem={renderSummary}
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
        onScrollBeginDrag={() => setIsAutoPlay(false)}
        onScrollEndDrag={() => setIsAutoPlay(true)}
        keyExtractor={(item) => item.leaseId}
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
    marginTop: verticalScale(20),
    marginBottom: verticalScale(12),
  },
  sectionTitle: {
    fontSize: scale(16),
    fontWeight: "bold",
    color: theme.colors.primary,
    marginLeft: CARD_MARGIN,
    marginBottom: verticalScale(13),
  },
  carousel: {
    flexGrow: 0,
  },
  card: {
    width: CARD_WIDTH,
    alignSelf: "center",
    borderRadius: moderateScale(18),
    backgroundColor: theme.colors.surface,
    padding: scale(18),
    minHeight: scale(245),
    borderLeftWidth: scale(4),
    borderLeftColor: theme.colors.primary,
    borderColor: theme.colors.backgroundColor,
    borderWidth: 1,
    shadowColor: "#DEE3F1",
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    marginBottom: scale(8),
    marginHorizontal: 0,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
    gap: scale(12),
  },
  leadingIcon: {
    backgroundColor: theme.colors.infoBackground,
    borderRadius: moderateScale(14),
    padding: scale(10),
    marginRight: scale(7),
    alignItems: "center",
    justifyContent: "center",
  },
  propertyTitle: {
    fontSize: scale(15),
    fontWeight: "bold",
    color: theme.colors.onSurface,
    flexShrink: 1,
    marginBottom: scale(2),
    letterSpacing: 0.08,
  },
  unitSubtitle: {
    fontSize: scale(12),
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
    marginBottom: scale(2),
  },
  amountSection: {
    marginBottom: scale(11),
    marginLeft: scale(4),
  },
  amountDueLabel: {
    fontSize: scale(10),
    color: theme.colors.secondaryTextColor,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: scale(3),
  },
  amountValue: {
    fontSize: scale(30),
    fontWeight: "700",
    letterSpacing: -1,
  },
  datePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.backgroundColor,
    borderRadius: scale(7),
    paddingVertical: scale(8),
    paddingHorizontal: scale(13),
    marginLeft: scale(-2),
    marginBottom: scale(6),
    marginTop: scale(8),
  },
  pillIcon: {
    marginRight: scale(6),
  },
  duePrefix: {
    fontSize: scale(11),
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
    marginRight: scale(2),
  },
  dueDate: {
    fontSize: scale(13),
    color: theme.colors.onSurface,
    fontWeight: "bold",
    marginLeft: scale(2),
    letterSpacing: 0.06,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(15),
    borderTopWidth: 1,
    borderTopColor: theme.colors.backgroundColor,
    paddingTop: scale(13),
    minHeight: scale(28),
    marginTop: scale(8),
    marginLeft: scale(1),
  },
  statusIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
  },
  statusDot: {
    width: scale(7),
    height: scale(7),
    borderRadius: scale(5),
    marginRight: scale(5),
  },
  statusText: {
    fontSize: scale(13),
    color: theme.colors.onSurface,
    fontWeight: "500",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(12),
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
    paddingVertical: scale(20),
    width: "100%",
  },
  emptyIcon: {
    marginBottom: scale(12),
    alignSelf: "center",
  },
  emptyTitle: {
    fontSize: scale(14),
    fontWeight: "bold",
    color: theme.colors.onSurface,
    marginBottom: scale(6),
    textAlign: "center",
    width: "100%",
  },
  emptyText: {
    fontSize: scale(12),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    lineHeight: scale(14),
    width: "100%",
  },
});
