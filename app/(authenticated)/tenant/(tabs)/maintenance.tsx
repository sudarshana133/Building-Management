import {
  getMaintenanceDashboardSummary,
  getMaintenanceRequests,
} from "@/api/tenant/maintenance";
import { MaintenancePhoto } from "@/api/tenant/types";
import MaintenanceCard from "@/components/authenticated/shared/MaintenanceCard";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";

import { Chip, Searchbar, Surface, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceRequest {
  id: string;
  title: string;
  status: STATUS;
  category: string;
  description: string;
  images: MaintenancePhoto[] | null;
  submittedDate: string;
  managerUpdate?: string;
}

const Maintenance = () => {
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const statuses = [
    "ALL",
    "OPEN",
    "IN_PROGRESS",
    "SUBMITTED",
    "RESOLVED",
    "CANCELLED",
  ];
  const STATUS_LABELS: Record<string, string> = {
    ALL: "All",
    OPEN: "Open",
    IN_PROGRESS: "In Progress",
    SUBMITTED: "Submitted",
    RESOLVED: "Resolved",
    CANCELLED: "Cancelled",
  };

  const [stats, setStats] = useState<{
    openRequests: number | undefined;
    inProgress: number | undefined;
    submitted: number | undefined;
    resolved: number | undefined;
  }>({
    openRequests: 0,
    inProgress: 0,
    submitted: 0,
    resolved: 0,
  });

  const [maintenanceRequests, setMaintenanceRequests] = useState<
    MaintenanceRequest[]
  >([]);

  const fetchData = useCallback(async () => {
    try {
      const [dashboardSummaryRes, maintenanceRequestsRes] =
        await Promise.allSettled([
          getMaintenanceDashboardSummary(),
          getMaintenanceRequests(),
        ]);

      if (dashboardSummaryRes.status === "fulfilled") {
        setStats({
          openRequests: dashboardSummaryRes.value.data.statusBreakdown.OPEN,
          inProgress:
            dashboardSummaryRes.value.data.statusBreakdown.IN_PROGRESS,
          submitted: dashboardSummaryRes.value.data.statusBreakdown.SUBMITTED,
          resolved: dashboardSummaryRes.value.data.statusBreakdown.RESOLVED,
        });
      } else {
        console.error(
          "Failed to fetch dashboard summary:",
          dashboardSummaryRes.reason
        );
        setStats({
          openRequests: undefined,
          inProgress: undefined,
          submitted: undefined,
          resolved: undefined,
        });
      }

      if (maintenanceRequestsRes.status === "fulfilled") {
        const data = maintenanceRequestsRes.value.data;
        setMaintenanceRequests(
          data.map((item) => ({
            id: item.id,
            title: item.apartmentUnitNumber,
            status: item.status,
            category: item.serviceCategoryName,
            description: item.description,
            images: item.photos,
            submittedDate: item.createdAt,
            managerUpdate: undefined,
          }))
        );
      } else {
        console.error(
          "Failed to fetch maintenance requests:",
          maintenanceRequestsRes.reason
        );
        setMaintenanceRequests([]);
      }
    } catch (error) {
      console.error("Failed to fetch maintenance data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, [fetchData]);

  const filteredRequests = maintenanceRequests.filter(
    (request: MaintenanceRequest) => {
      const matchesFilter =
        selectedFilter === "ALL" || request.status === selectedFilter;
      const matchesSearch =
        request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    }
  );

  // Loading skeleton for stats cards
  const renderStatsCardSkeleton = () => (
    <Surface style={styles.statsCard} elevation={1}>
      <Skeleton
        width={60}
        height={32}
        borderRadius={6}
        animated={true}
        style={{ marginBottom: verticalScale(8) }}
      />
      <Skeleton width="80%" height={14} borderRadius={4} animated={true} />
    </Surface>
  );

  // Loading skeleton for maintenance cards
  const renderMaintenanceCardSkeleton = (index: number) => (
    <Surface
      key={`skeleton-${index}`}
      style={styles.skeletonCard}
      elevation={1}
    >
      <View style={styles.skeletonHeader}>
        <Skeleton width={48} height={48} borderRadius={24} animated={true} />
        <View style={styles.skeletonHeaderContent}>
          <Skeleton
            width="60%"
            height={18}
            borderRadius={4}
            animated={true}
            style={{ marginBottom: verticalScale(6) }}
          />
          <Skeleton width="40%" height={14} borderRadius={4} animated={true} />
        </View>
        <Skeleton width={70} height={28} borderRadius={14} animated={true} />
      </View>
      <Skeleton
        width="100%"
        height={16}
        borderRadius={4}
        animated={true}
        style={{ marginTop: verticalScale(12) }}
      />
      <Skeleton
        width="30%"
        height={12}
        borderRadius={4}
        animated={true}
        style={{ marginTop: verticalScale(16) }}
      />
    </Surface>
  );

  const renderStatsCard = (title: string, subtitle: string, value?: number) => (
    <Surface style={styles.statsCard} elevation={1}>
      <Text
        style={
          value !== undefined
            ? styles.statsValue
            : {
                fontSize: moderateScale(23),
                color: "#555",
                marginBottom: verticalScale(4),
              }
        }
      >
        {value !== undefined ? value : "N/A"}
      </Text>
      <Text style={styles.statsTitle}>{subtitle}</Text>
    </Surface>
  );

  const renderMaintenanceCard = (item: MaintenanceRequest, index: number) => (
    <MaintenanceCard
      key={item.id}
      id={item.id}
      title={item.title}
      status={item.status}
      category={item.category}
      description={item.description}
      images={item.images}
      submittedDate={item.submittedDate}
      managerUpdate={item.managerUpdate}
      onPress={(id: string) => {
        router.push(`/(authenticated)/tenant/maintenance/${id}`);
      }}
    />
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          {loading ? (
            <>
              {renderStatsCardSkeleton()}
              {renderStatsCardSkeleton()}
            </>
          ) : (
            <>
              {renderStatsCard(
                "Open",
                "Open Maintenance Request",
                stats.openRequests
              )}
              {renderStatsCard("In Progress", "In Progress", stats.inProgress)}
            </>
          )}
        </View>
        <View style={styles.statsRow}>
          {loading ? (
            <>
              {renderStatsCardSkeleton()}
              {renderStatsCardSkeleton()}
            </>
          ) : (
            <>
              {renderStatsCard("Submitted", "Submitted", stats.submitted)}
              {renderStatsCard("Resolved", "Resolved", stats.resolved)}
            </>
          )}
        </View>
      </View>

      {/* Filter Chips - Improved Design */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          {statuses.map((status: string) => (
            <Chip
              key={status}
              mode={selectedFilter === status ? "flat" : "outlined"}
              onPress={() => setSelectedFilter(status)}
              style={[
                styles.filterChip,
                selectedFilter === status && styles.selectedChip,
              ]}
              textStyle={[
                styles.chipText,
                selectedFilter === status && styles.selectedChipText,
              ]}
            >
              {STATUS_LABELS[status] || status}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search Maintenance"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
          iconColor={theme.colors.primary}
          elevation={2}
        />
      </View>

      {/* Maintenance Cards List */}
      <View style={styles.listContainer}>
        {loading ? (
          // Show skeleton loading
          <>{[1, 2, 3].map((index) => renderMaintenanceCardSkeleton(index))}</>
        ) : maintenanceRequests.length > 0 ? (
          filteredRequests.length > 0 ? (
            filteredRequests.map((item, index) =>
              renderMaintenanceCard(item, index)
            )
          ) : (
            <View style={styles.emptySearchContainer}>
              <EmptyStateScreen
                image={require("@/assets/images/tenant/NoRentPayment.png")}
                title="No matching requests"
                subtitle="Try adjusting your search or filter criteria."
              />
            </View>
          )
        ) : (
          <View style={styles.emptyContainer}>
            <EmptyStateScreen
              image={require("@/assets/images/tenant/NoRentPayment.png")}
              title="No maintenance Requests"
              subtitle="All good for now! Create a new request if something needs attention."
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Maintenance;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  statsContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(12),
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  statsCard: {
    flex: 0.48,
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(12),
    borderRadius: scale(12),
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  statsValue: {
    fontSize: moderateScale(24),
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: verticalScale(2),
  },
  statsTitle: {
    fontSize: moderateScale(11),
    color: "#666",
    textAlign: "center",
    lineHeight: verticalScale(14),
  },
  filtersContainer: {
    paddingVertical: verticalScale(12),
  },
  filtersContent: {
    paddingHorizontal: scale(16),
    gap: scale(8),
  },
  filterChip: {
    backgroundColor: "#EBEFFA",
    borderColor: theme.colors.primary,
    borderRadius: scale(20),
    marginRight: scale(8),
  },
  selectedChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    fontSize: moderateScale(12),
    color: theme.colors.primary,
  },
  selectedChipText: {
    color: "#FFFFFF",
  },
  searchContainer: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(16),
  },
  searchBar: {
    backgroundColor: "#FFFFFF",
    borderRadius: scale(12),
    elevation: 2,
  },
  searchInput: {
    fontSize: moderateScale(14),
  },
  listContainer: {
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: verticalScale(300),
  },
  emptySearchContainer: {
    justifyContent: "center",
    alignItems: "center",
    minHeight: verticalScale(200),
    paddingHorizontal: scale(16),
  },
  skeletonCard: {
    margin: scale(16),
    backgroundColor: "#FFFFFF",
    padding: scale(16),
    borderRadius: scale(12),
  },
  skeletonHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(12),
  },
  skeletonHeaderContent: {
    flex: 1,
    marginLeft: scale(12),
    marginRight: scale(12),
  },
});
