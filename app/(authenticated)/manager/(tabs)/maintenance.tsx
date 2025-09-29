import { getAllMaintenanceRequests } from "@/api/manager/maintenance";
// import {
//     getMaintenanceDashboardSummary
// } from "@/api/tenant/maintenance";
import MaintenanceCard from "@/components/authenticated/tenant/MaintenanceCard";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import Skeleton from "@/components/ui/Skeleton";
import { STATUS_LABELS } from "@/constants/manager/Status";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";

import { Chip, Searchbar, Surface } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceRequest {
  id: string;
  title: string;
  status: STATUS;
  category: string;
  description: string;
  images: string[];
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

  const [maintenanceRequests, setMaintenanceRequests] = useState<
    MaintenanceRequest[]
  >([]);

  const fetchData = useCallback(async () => {
    try {
      const maintenanceRequestsRes = await getAllMaintenanceRequests();

      const data = maintenanceRequestsRes.data;
      setMaintenanceRequests(
        data.map((item) => ({
          title: item.title,
          status: item.status,
          category: "N/A",
          description: item.description,
          images: item.photos ? item.photos : [],
          submittedDate: item.createdAt,
          managerUpdate: undefined,
          id: item.id,
        }))
      );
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
        router.push(`/(authenticated)/manager/maintenance/${id}`);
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
