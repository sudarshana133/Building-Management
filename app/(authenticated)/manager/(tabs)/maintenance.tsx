import { getAllMaintenanceRequests } from "@/api/manager/maintenance";
import {
  getProperties,
  getRecentMaintenceOfProperty,
  getUnitsUnderProperty,
} from "@/api/manager/property";
import { PropertyData } from "@/api/manager/types";
import { MaintenancePhoto, UnitData } from "@/api/types";
import MaintenanceSkeleton from "@/components/authenticated/manager/skeletons/MaintenanceSkeleton";
import MaintenanceCard from "@/components/authenticated/shared/MaintenanceCard";
import DropDown from "@/components/ui/DropDown";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { STATUS_LABELS } from "@/constants/manager/Status";
import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Chip, IconButton, Searchbar, Text } from "react-native-paper";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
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
  priority?: string;
  apartmentId?: string;
  unitNumber?: string;
}

const Maintenance = () => {
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const priorities = ["ALL", "HIGH", "MEDIUM", "LOW"];
  const [selectedPriority, setSelectedPriority] = useState("ALL");
  const [completePropertiesData, setCompletePropertiesData] = useState<
    PropertyData[]
  >([]);
  const [properties, setProperties] = useState<string[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [completeUnitsDetails, setCompleteUnitDetails] = useState<UnitData[]>(
    []
  );
  const [units, setUnits] = useState<string[]>([]);
  const [selectedUnitId, setSelectedUnitId] = useState("ALL");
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
  const [filterExpanded, setFilterExpanded] = useState(true);
  const MAX_FILTER_HEIGHT = 300; // Or measure with onLayout if needed
  const filterAnim = useSharedValue(filterExpanded ? 1 : 0);

  const filterPanelAnimatedStyle = useAnimatedStyle(() => ({
    maxHeight: filterAnim.value * MAX_FILTER_HEIGHT, // 0 when collapsed, max when open
    opacity: filterAnim.value,
    overflow: "hidden",
  }));

  // Animation stuffs
  useEffect(() => {
    filterAnim.value = withTiming(filterExpanded ? 1 : 0, {
      duration: 380,
      easing: Easing.inOut(Easing.exp),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterExpanded]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const maintenanceRequestsRes = await getAllMaintenanceRequests();
      const data = maintenanceRequestsRes.data;
      setMaintenanceRequests(
        data.map((item: any) => ({
          title: item.title,
          status: item.status,
          category: item.serviceCategoryName || "N/A",
          description: item.description,
          images: item.photos ? item.photos : [],
          submittedDate: item.createdAt,
          managerUpdate: item.managerUpdate,
          id: item.id,
          priority: item.priority,
          apartmentId: item.apartmentId,
          unitNumber: item.apartmentUnitNumber,
        }))
      );
    } catch (error) {
      console.error("Failed to fetch maintenance data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, [fetchData]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadInitialData = async () => {
        await fetchData(); // Fetches maintenance requests

        // Fetch properties
        try {
          const res = await getProperties();
          if (isActive) {
            setCompletePropertiesData(res.data);
            setProperties(res.data.map((item) => item.name));
          }
        } catch (error) {
          console.error("Failed to fetch properties:", error);
          if (isActive) {
            setCompletePropertiesData([]);
            setProperties([]);
          }
        }
      };

      loadInitialData();

      return () => {
        isActive = false;
      };
    }, [fetchData])
  );

  // set the maintenance request based on the property
  useEffect(() => {
    (async () => {
      try {
        if (!selectedPropertyId) {
          // When property is deselected, fetch all units if needed or reset
          setCompleteUnitDetails([]);
          setUnits([]);
          // Refetch all maintenance requests if the logic requires it
          const res = await getAllMaintenanceRequests();
          const data = res.data;
          setMaintenanceRequests(
            data.map((item: any) => ({
              title: item.title,
              status: item.status,
              category: item.serviceCategoryName || "N/A",
              description: item.description, // Corrected typo from `descriptoin`
              images: item.photos ? item.photos : [],
              submittedDate: item.createdAt,
              managerUpdate: item.managerUpdate,
              id: item.id,
              priority: item.priority,
              apartmentId: item.apartmentId,
              unitNumber: item.apartmentUnitNumber,
            }))
          );
        } else {
          // Fetch units for the selected property
          const unitsRes = await getUnitsUnderProperty(selectedPropertyId);
          setCompleteUnitDetails(unitsRes.data);
          setUnits(unitsRes.data.map((item) => item.unitNumber));

          // Fetch maintenance requests for the selected property
          const maintenanceRes = await getRecentMaintenceOfProperty(
            selectedPropertyId
          );
          const data = maintenanceRes.data;
          setMaintenanceRequests(
            data.map((item: any) => ({
              title: item.title,
              status: item.status,
              category: item.serviceCategoryName || "N/A",
              description: item.description,
              images: item.photos ? item.photos : [],
              submittedDate: item.createdAt,
              managerUpdate: item.managerUpdate,
              id: item.id,
              priority: item.priority,
              apartmentId: item.apartmentId,
              unitNumber: item.apartmentUnitNumber,
            }))
          );
        }
      } catch {
        // Reset units and maintenance requests on error
        if (selectedPropertyId) {
          setCompleteUnitDetails([]);
          setUnits([]);
        }
        setMaintenanceRequests([]);
      }
    })();
  }, [selectedPropertyId]);

  const filteredRequests = maintenanceRequests.filter(
    (request: MaintenanceRequest) => {
      const matchesFilter =
        selectedFilter === "ALL" || request.status === selectedFilter;
      const matchesSearch =
        request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (request.category || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      const matchesPriority =
        selectedPriority === "ALL" ||
        request.priority?.toUpperCase() === selectedPriority;
      const matchesUnit =
        selectedUnitId === "ALL" || request.apartmentId === selectedUnitId;
      return matchesFilter && matchesSearch && matchesPriority && matchesUnit;
    }
  );

  const handleClearFilters = async () => {
    setSelectedFilter("ALL");
    setSearchQuery("");
    setSelectedPriority("ALL");
    setSelectedPropertyId("");
    setSelectedUnitId("ALL");
  };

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

  if (loading) {
    return <MaintenanceSkeleton />;
  }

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

        {/* Accordion Filter Section */}
        <View style={styles.filterPanel}>
          <View style={styles.filtersHeaderRow}>
            <Text style={styles.filtersHeader}>Filters</Text>
            <TouchableOpacity
              onPress={() => setFilterExpanded((prev) => !prev)}
              style={styles.filtersToggle}
            >
              <IconButton
                icon={filterExpanded ? "chevron-up" : "chevron-down"}
                size={25}
                style={{ margin: 0 }}
                iconColor={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>
          <Animated.View style={filterPanelAnimatedStyle}>
            <>
              <View style={styles.filterFieldWrap}>
                <Text style={styles.filterFieldLabel}>Priority</Text>
                <View>
                  <DropDown
                    data={priorities}
                    label="label"
                    isSearchable={false}
                    onSelecteItem={(item: string) => setSelectedPriority(item)}
                    placeholder="All Priorities"
                    searchPlaceholder=""
                  />
                </View>
              </View>
              <View style={styles.filterFieldWrap}>
                <Text style={styles.filterFieldLabel}>Property</Text>
                <View>
                  <DropDown
                    data={properties}
                    label="label"
                    isSearchable={false}
                    onSelecteItem={(item: string) => {
                      const selectedProperty = completePropertiesData.find(
                        (prop) => prop.name === item
                      );
                      setSelectedPropertyId(selectedProperty?.id || "");
                      setSelectedUnitId("ALL");
                    }}
                    placeholder="All Properties"
                    searchPlaceholder=""
                  />
                </View>
              </View>
              <View style={styles.filterFieldWrap}>
                <Text style={styles.filterFieldLabel}>Unit</Text>
                <View>
                  <DropDown
                    data={["ALL", ...units]}
                    label="label"
                    isSearchable={false}
                    onSelecteItem={(item: string) => {
                      if (item === "ALL") setSelectedUnitId("ALL");
                      else {
                        const selectedUnit = completeUnitsDetails.find(
                          (unit) => unit.unitNumber === item
                        );
                        setSelectedUnitId(selectedUnit?.id || "");
                      }
                    }}
                    placeholder="All Units"
                    searchPlaceholder=""
                  />
                </View>
              </View>
            </>
          </Animated.View>
        </View>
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
        {maintenanceRequests.length > 0 ? (
          filteredRequests.length > 0 ? (
            filteredRequests.map((item, index) =>
              renderMaintenanceCard(item, index)
            )
          ) : (
            <View style={styles.emptySearchContainer}>
              <EmptyStateScreen
                image={require("@/assets/images/tenant/NoRentPayment.png")}
                title="No maintenance requests found"
                subtitle="Try adjusting your filters to see more results."
                isButtonRequired={true}
                buttonTitle="Clear Filters"
                onPress={handleClearFilters}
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
  filterPanel: {
    backgroundColor: "#FFFFFF",
    margin: 0,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: scale(12),
    shadowColor: "#EBEFFA",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 0,
    marginTop: 12,
    marginHorizontal: moderateScale(8),
  },
  filtersHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  filtersToggle: {
    justifyContent: "center",
    alignItems: "center",
    padding: 0,
    margin: 0,
  },
  filtersHeader: {
    color: "#25265E",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 0.15,
  },
  filterFieldWrap: {
    marginBottom: 12,
  },
  filterFieldLabel: {
    color: theme.colors.primaryTextColor,
    fontSize: 13,
    marginBottom: 4,
    fontWeight: "600",
    letterSpacing: 0.12,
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
});
