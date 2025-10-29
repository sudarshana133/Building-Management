import { getTenantLeases } from "@/api/tenant/leases";
import { LeaseDetail } from "@/api/tenant/types";
import { theme } from "@/styles/theme";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  View,
  ViewToken,
} from "react-native";
import { Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import LeaseSummaryError from "./LeaseSummaryError";

const { width: screenWidth } = Dimensions.get("window");

interface LeaseCarouselProps {
  autoScrollInterval?: number;
}

export default function LeaseSummaryCarousel({
  autoScrollInterval = 4000,
}: LeaseCarouselProps) {
  const [leases, setLeases] = useState<LeaseDetail[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const flatListRef = useRef<FlatList<LeaseDetail>>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);

  useFocusEffect(
    useCallback(() => {
      let isCancelled = false;

      const loadLeases = async () => {
        try {
          setIsLoading(true);
          setHasError(false);

          const leaseResponse = await getTenantLeases();

          if (!isCancelled) {
            if (leaseResponse.data && leaseResponse.data.length > 0) {
              setLeases(leaseResponse.data);
              setHasError(false);
            } else {
              setLeases([]);
              setHasError(true);
            }
          }
        } catch {
          if (!isCancelled) {
            setLeases([]);
            setHasError(true);
          }
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
          }
        }
      };

      loadLeases();
      return () => {
        isCancelled = true;
      };
    }, [])
  );

  useEffect(() => {
    if (isAutoPlay && leases.length > 1 && !isLoading) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % leases.length;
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
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlay, leases.length, isLoading, autoScrollInterval]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index!);
      }
    },
    []
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const onScrollBeginDrag = () => {
    setIsAutoPlay(false);
  };

  const onScrollEndDrag = () => {
    if (leases.length > 1) {
      setIsAutoPlay(true);
    }
  };

  const formatDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    const end = new Date(endDate).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    return `${start} - ${end}`;
  };

  const renderLeaseItem = ({ item }: { item: LeaseDetail }) => (
    <View style={styles.carouselItem}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Image
            source={require("@/assets/images/dummy/image.png")}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.propertyName}</Text>
            <Text style={styles.subInfo}>
              <Text style={styles.unitLabel}>Unit: </Text>
              <Text style={styles.unitValue}>{item.unitNumber}</Text>
            </Text>
            <Text style={styles.address} numberOfLines={2}>
              {item.propertyAddress}
            </Text>
            <Text style={styles.dates}>
              {formatDateRange(item.startDate, item.endDate)}
            </Text>
            <Text style={styles.rent}>
              ${item.monthlyRent.toLocaleString()}/month
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderPaginationDots = () => {
    if (leases.length <= 1) return null;
    return (
      <View style={styles.paginationContainer}>
        {leases.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Lease Summary</Text>
        <View style={styles.card}>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading leases...</Text>
          </View>
        </View>
      </View>
    );
  }

  if (hasError || leases.length === 0) {
    return <LeaseSummaryError />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lease Summary</Text>
      <FlatList
        ref={flatListRef}
        data={leases}
        renderItem={renderLeaseItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollBeginDrag={onScrollBeginDrag}
        onScrollEndDrag={onScrollEndDrag}
        keyExtractor={(item) => item.connectionId}
        getItemLayout={(_, index) => ({
          length: screenWidth - scale(32),
          offset: (screenWidth - scale(32)) * index,
          index,
        })}
      />
      {renderPaginationDots()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  header: {
    fontSize: scale(16),
    fontWeight: "bold",
    marginBottom: verticalScale(13),
    color: theme.colors.primary,
  },
  carouselItem: {
    width: screenWidth - scale(32),
    paddingRight: scale(16),
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: moderateScale(12),
    padding: scale(12),
  },
  row: {
    flexDirection: "row",
    gap: scale(12),
    alignItems: "center",
  },
  image: {
    width: scale(60),
    height: scale(60),
    borderRadius: moderateScale(8),
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: scale(14),
    marginBottom: scale(1),
    color: theme.colors.primary,
  },
  subInfo: {
    flexDirection: "row",
    marginBottom: verticalScale(2),
    color: theme.colors.primaryTextColor,
    fontSize: scale(12),
    marginTop: verticalScale(2),
  },
  unitLabel: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "600",
    fontSize: scale(11),
  },
  unitValue: {
    color: theme.colors.primaryTextColor,
    fontWeight: "bold",
    fontSize: scale(12),
  },
  address: {
    color: theme.colors.primaryTextColor,
    fontSize: scale(12),
    marginBottom: scale(1),
    lineHeight: scale(16),
  },
  dates: {
    color: theme.colors.secondaryTextColor,
    fontSize: scale(11),
    marginBottom: scale(1),
  },
  rent: {
    color: theme.colors.success,
    fontSize: scale(12),
    fontWeight: "600",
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
  loadingContainer: {
    padding: scale(20),
    alignItems: "center",
  },
  loadingText: {
    color: theme.colors.secondaryTextColor,
    fontSize: scale(12),
  },
  errorText: {
    color: theme.colors.error,
    fontSize: scale(12),
  },
});
