import { getTenantLeases } from "@/api/tenant/leases";
import { getAllPayments, getLeasePaymentSchedule } from "@/api/tenant/payment";
import { PaymentScheduleItem } from "@/api/tenant/payment-types";
import { LeaseDetail } from "@/api/tenant/types";
import RentCard, {
  PayStatus,
} from "@/components/authenticated/tenant/RentCard";
import DropDown from "@/components/ui/DropDown";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { theme } from "@/styles/theme";
import { mapApiStatusToPayStatus } from "@/utils/payment-utils";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CalendarPicker from "react-native-calendar-picker";
import { ActivityIndicator, Button, Chip, Searchbar } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface RentItem {
  id: string;
  propertyName: string;
  unitId: string;
  status: PayStatus;
  amount: number;
  dueDate: Date;
  month: string;
  leaseId: string;
  paymentId: string;
}

type FilterType = "All" | PayStatus;

const RentPayment = () => {
  const [rentItems, setRentItems] = useState<RentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [leases, setLeases] = useState<LeaseDetail[]>([]);
  const [selectedLeaseId, setSelectedLeaseId] = useState<string>("");
  const [selectedUnit, setSelectedUnit] = useState<string>("");
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const ITEMS_PER_PAGE = 10;
  const filterOptions: FilterType[] = ["All", "Paid", "Pending", "Overdue"];

  const loadMorePayments = async () => {
    if (loading || !hasMore || !selectedLeaseId) return;

    setLoading(true);
    setError(null);

    const nextPage = page + 1;
    let startMonth;
    if (rentItems.length > 0) {
    }
    if (rentItems.length > 0) {
      // Get last item's month and increment by 1 (needs real logic for your data)
      const lastItemMonth = rentItems[rentItems.length - 1].month;
      // Convert 'YYYY-MM' to Date and next month
      const date = new Date(lastItemMonth + "-01");
      date.setMonth(date.getMonth() + 1);
      startMonth = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
    }

    try {
      const response = await getLeasePaymentSchedule(
        selectedLeaseId,
        ITEMS_PER_PAGE,
        startMonth
      );
      if (response.success && response.data.schedule.length > 0) {
        const newItems: RentItem[] = response.data.schedule.map(
          (item: PaymentScheduleItem, index: number) => ({
            id: `${selectedLeaseId}-${item.month}-${index + rentItems.length}`,
            propertyName: response.data.propertyName,
            unitId: selectedUnit,
            status: mapApiStatusToPayStatus(item.status),
            amount: item.totalAmount,
            dueDate: new Date(item.dueDate),
            month: item.month,
            leaseId: selectedLeaseId,
            paymentId: item.paymentTransactionId,
          })
        );
        setRentItems((prev) => {
          const loadedMonths = new Set(prev.map((item) => item.month));
          const uniqueNewItems = newItems.filter(
            (item) => !loadedMonths.has(item.month)
          );
          return [...prev, ...uniqueNewItems];
        });

        setPage(nextPage);
        setHasMore(newItems.length === ITEMS_PER_PAGE);
      } else {
        setHasMore(false);
      }
    } catch {
      setError("Failed to load more payments.");
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };
  // Load leases on component mount
  useEffect(() => {
    const fetchLeases = async () => {
      try {
        const res = await getTenantLeases();
        setLeases(res.data);
      } catch (error) {
        console.error("Error fetching leases:", error);
        setLeases([]);
      }
    };

    fetchLeases();
  }, []);

  // Load payments when selectedLeaseId or activeFilter changes
  useEffect(() => {
    const loadPayments = async () => {
      if (!selectedLeaseId) {
        setRentItems([]);
        setHasMore(true);
        setPage(0);
        return;
      }
      setLoading(true);
      setError(null);
      setPage(0);
      setHasMore(true);
      try {
        // Load ALL payments once and filter client-side (faster than multiple API calls)
        console.log(`🔍 UI: Loading all payments for lease ${selectedLeaseId}`);
        const response = await getAllPayments('all');

        console.log(`📦 UI: Response - success=${response.success}, data length=${response.data?.length || 0}`);

        if (response.success && response.data.length > 0) {
          const filteredByConnection = response.data.filter((payment: any) => payment.connectionId === selectedLeaseId);
          console.log(`✅ UI: Filtered by connectionId ${selectedLeaseId}: ${filteredByConnection.length} payments`);

          const transformedData: RentItem[] = filteredByConnection.map((payment: any) => ({
            id: payment.id,
            propertyName: payment.propertyName,
            unitId: payment.unitNumber || selectedUnit,
            status: mapApiStatusToPayStatus(payment.statusLabel),
            amount: payment.amount,
            dueDate: new Date(payment.dueDate),
            month: new Date(payment.dueDate).toISOString().slice(0, 7),
            leaseId: selectedLeaseId,
            paymentId: payment.id,
          }));
          console.log(`✨ UI: Setting ${transformedData.length} rent items (will filter by ${activeFilter} client-side)`);
          setRentItems(transformedData);
          setHasMore(false);
        } else {
          console.log(`⚠️ UI: Empty response, clearing items`);
          setRentItems([]);
          setHasMore(false);
        }
      } catch {
        setError("Failed to load payments. Please try again.");
        setRentItems([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    };
    loadPayments();
  }, [selectedLeaseId, selectedUnit]);

  // Filter and search rent items
  const filteredRentItems = useMemo(() => {
    let filtered = rentItems;

    // Apply client-side filter on statusLabel to separate "Pending" from "Overdue" and "Paid"
    // (Backend returns all PENDING status payments, but UI needs to separate by statusLabel)
    if (activeFilter === "Paid") {
      filtered = filtered.filter((item) => item.status === "Paid");
    } else if (activeFilter === "Pending") {
      filtered = filtered.filter((item) => item.status === "Pending");
    } else if (activeFilter === "Overdue") {
      filtered = filtered.filter((item) => item.status === "Overdue");
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (item) =>
          item.propertyName.toLowerCase().includes(query) ||
          item.unitId.toLowerCase().includes(query) ||
          item.status.toLowerCase().includes(query) ||
          item.month.toLowerCase().includes(query)
      );
    }

    // Apply date range filter
    if (startDate && endDate) {
      filtered = filtered.filter((item) => {
        const itemDate = item.dueDate;
        return itemDate >= startDate && itemDate <= endDate;
      });
    } else if (startDate) {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(
          item.dueDate.getFullYear(),
          item.dueDate.getMonth(),
          item.dueDate.getDate()
        );
        const filterDate = new Date(
          startDate.getFullYear(),
          startDate.getMonth(),
          startDate.getDate()
        );
        return itemDate.getTime() === filterDate.getTime();
      });
    }

    // Sort by due date (oldest first)
    return filtered.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }, [rentItems, activeFilter, searchQuery, startDate, endDate]);

  // Handle unit selection
  const handleUnitSelection = (unitId: string) => {
    const selectedLease = leases.find((lease) => lease.unitId === unitId);
    if (selectedLease) {
      setSelectedLeaseId(selectedLease.connectionId);
      setSelectedUnit(unitId);
      setActiveFilter("All"); // Reset filter when changing unit
      setSearchQuery(""); // Reset search
      setStartDate(null); // Reset date filter
      setEndDate(null);
    }
  };

  // Filter chip styles
  const getChipStyle = (filter: FilterType) => {
    const isActive = activeFilter === filter;
    return {
      backgroundColor: isActive ? theme.colors.primary : theme.colors.surface,
      borderColor: isActive ? theme.colors.primary : "#E5E5E5",
      borderWidth: 1,
    };
  };

  const getChipTextStyle = (filter: FilterType) => {
    const isActive = activeFilter === filter;
    return {
      color: isActive ? "white" : theme.colors.primaryTextColor,
      fontWeight: (isActive ? "600" : "500") as "600" | "500",
    };
  };

  // Format selected date for display
  const formatSelectedDate = () => {
    if (startDate && endDate) {
      return `${startDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })} - ${endDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}`;
    } else if (startDate) {
      return startDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
    return "Select date";
  };

  const handleDateSelection = () => {
    setIsDatePickerVisible(false);
  };

  const handleDateCancel = () => {
    setStartDate(null);
    setEndDate(null);
    setIsDatePickerVisible(false);
  };

  const clearDateFilter = () => {
    setStartDate(null);
    setEndDate(null);
  };

  // Loading state
  if (loading && rentItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.dropdownContainer}>
          <Text style={styles.unitTitle}>Select Unit</Text>
          <DropDown
            data={leases.map((lease) => lease.unitId)}
            isSearchable={false}
            onSelecteItem={handleUnitSelection}
            placeholder="Select Unit"
            searchPlaceholder=""
            label=""
          />
        </View>
      </View>
    );
  }

  // Error state
  if (error && !loading) {
    return (
      <View style={styles.container}>
        <DropDown
          data={leases.map((lease) => lease.unitId)}
          isSearchable={false}
          onSelecteItem={handleUnitSelection}
          placeholder="Select Unit"
          searchPlaceholder=""
          label=""
        />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button
            mode="contained"
            onPress={() => {}}
            style={styles.retryButton}
          >
            Retry
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Unit Selection */}
      <View style={styles.dropdownContainer}>
        <Text style={styles.unitTitle}>Select Unit</Text>
        <DropDown
          data={leases.map((lease) => lease.unitId)}
          isSearchable={false}
          onSelecteItem={handleUnitSelection}
          placeholder="Select Unit"
          searchPlaceholder=""
          label=""
        />
      </View>

      {rentItems.length > 0 ? (
        <>
          {/* Filter Chips */}
          <View style={styles.filterContainer}>
            {filterOptions.map((filter) => (
              <Chip
                key={filter}
                style={[styles.filterChip, getChipStyle(filter)]}
                textStyle={[styles.filterChipText, getChipTextStyle(filter)]}
                onPress={() => setActiveFilter(filter)}
                rippleColor="transparent"
              >
                {filter}
              </Chip>
            ))}
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Searchbar
              placeholder="Search Rent Payment"
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
              inputStyle={styles.searchInput}
              iconColor={theme.colors.secondaryTextColor}
              placeholderTextColor={theme.colors.secondaryTextColor}
              right={() => (
                <TouchableOpacity
                  onPress={() => setIsDatePickerVisible(true)}
                  style={styles.calendarIconContainer}
                >
                  <MaterialIcons
                    name="calendar-today"
                    size={scale(20)}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
              )}
            />

            {/* Date Filter Indicator */}
            {(startDate || endDate) && (
              <View style={styles.dateFilterIndicator}>
                <Text style={styles.dateFilterText}>
                  {formatSelectedDate()}
                </Text>
                <TouchableOpacity
                  onPress={clearDateFilter}
                  style={styles.clearDateButton}
                >
                  <MaterialIcons
                    name="close"
                    size={scale(16)}
                    color={theme.colors.secondaryTextColor}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Results Counter */}
          {(searchQuery || activeFilter !== "All" || startDate || endDate) && (
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsText}>
                {filteredRentItems.length} payment
                {filteredRentItems.length !== 1 ? "s" : ""} found
              </Text>
            </View>
          )}

          {/* Rent Cards */}
          <FlatList
            data={filteredRentItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <RentCard
                propertyName={item.propertyName}
                unitId={item.unitId}
                status={item.status}
                amount={item.amount}
                dueDate={item.dueDate}
                leaseId={item.leaseId}
                paymentId={item.paymentId}
              />
            )}
            onEndReached={loadMorePayments}
            onEndReachedThreshold={0.5}
            ListFooterComponent={() => {
              if (loading && hasMore && rentItems.length > 0) {
                return <ActivityIndicator size="large" />;
              }
              if (!hasMore && rentItems.length > 0) {
                return (
                  <Text
                    style={{
                      textAlign: "center",
                      padding: 16,
                      color: theme.colors.secondaryTextColor,
                    }}
                  >
                    No more records to load
                  </Text>
                );
              }
              return null;
            }}
            ListEmptyComponent={
              <View style={styles.noResultsContainer}>
                <MaterialIcons
                  name="search-off"
                  size={scale(48)}
                  color={theme.colors.secondaryTextColor}
                />
                <Text style={styles.noResultsTitle}>No payments found</Text>
                {/* ...rest unchanged... */}
              </View>
            }
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          />
        </>
      ) : (
        <View style={styles.emptyStateContainer}>
          <EmptyStateScreen
            image={require("@/assets/images/tenant/NoRentPayment.png")}
            title="No Payment Records Found"
            subtitle={
              selectedLeaseId
                ? "No payment records found for the selected unit."
                : "Select a unit to view payment records."
            }
          />
        </View>
      )}

      {/* Date Picker Modal */}
      {isDatePickerVisible && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={isDatePickerVisible}
          onRequestClose={handleDateCancel}
        >
          <View style={styles.modalContainer}>
            <View style={styles.calendarContainer}>
              {/* Header */}
              <View style={styles.calendarHeader}>
                <Text style={styles.calendarHeaderTitle}>
                  Select date range
                </Text>
                <Text style={styles.selectedDateText}>
                  {formatSelectedDate()}
                </Text>
              </View>

              {/* Calendar */}
              <View style={styles.calendarWrapper}>
                <CalendarPicker
                  allowRangeSelection={true}
                  onDateChange={(date, type) => {
                    if (type === "END_DATE") {
                      setEndDate(date);
                    } else {
                      setStartDate(date);
                      setEndDate(null);
                    }
                  }}
                  selectedStartDate={startDate || undefined}
                  selectedEndDate={endDate || undefined}
                  width={scale(300)}
                  height={verticalScale(300)}
                  todayBackgroundColor={theme.colors.primary}
                  selectedDayColor={theme.colors.primary}
                  selectedDayTextColor="#FFFFFF"
                  selectedRangeStyle={{
                    backgroundColor: theme.colors.primary + "20",
                  }}
                  textStyle={{
                    fontFamily: "System",
                    color: theme.colors.primaryTextColor,
                  }}
                  monthTitleStyle={{
                    color: theme.colors.primaryTextColor,
                    fontWeight: "600",
                    fontSize: moderateScale(16),
                  }}
                  yearTitleStyle={{
                    color: theme.colors.primaryTextColor,
                    fontWeight: "600",
                    fontSize: moderateScale(16),
                  }}
                  previousTitleStyle={{
                    color: theme.colors.primary,
                    fontSize: moderateScale(16),
                  }}
                  nextTitleStyle={{
                    color: theme.colors.primary,
                    fontSize: moderateScale(16),
                  }}
                />
              </View>

              {/* Buttons */}
              <View style={styles.buttonContainer}>
                <Button
                  mode="outlined"
                  onPress={handleDateCancel}
                  style={styles.cancelButton}
                  labelStyle={styles.cancelButtonText}
                >
                  Cancel
                </Button>
                <Button
                  mode="contained"
                  onPress={handleDateSelection}
                  style={styles.selectButton}
                  labelStyle={styles.selectButtonText}
                >
                  Apply
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default RentPayment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  dropdownContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(12),
  },
  unitTitle: {
    fontSize: 15,
    marginVertical: verticalScale(7),
    marginLeft: scale(3),
    fontWeight: 600,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(14),
    color: theme.colors.secondaryTextColor,
    fontFamily: "System",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(32),
  },
  errorText: {
    fontSize: moderateScale(14),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    marginBottom: verticalScale(16),
    fontFamily: "System",
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: scale(8),
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(12),
    gap: scale(8),
    flexWrap: "wrap",
  },
  filterChip: {
    height: verticalScale(36),
    borderRadius: scale(18),
    paddingHorizontal: scale(16),
    justifyContent: "center",
    alignItems: "center",
    elevation: 0,
  },
  filterChipText: {
    fontSize: moderateScale(13),
    textAlign: "center",
    lineHeight: verticalScale(20),
    fontFamily: "System",
  },
  searchContainer: {
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(12),
  },
  searchBar: {
    backgroundColor: theme.colors.surface,
    borderRadius: scale(12),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    fontSize: moderateScale(14),
    fontFamily: "System",
  },
  calendarIconContainer: {
    paddingHorizontal: scale(8),
    paddingVertical: scale(8),
  },
  dateFilterIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors.primary + "15",
    borderRadius: scale(8),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    marginTop: verticalScale(8),
  },
  dateFilterText: {
    fontSize: moderateScale(12),
    color: theme.colors.primary,
    fontWeight: "500",
    fontFamily: "System",
  },
  clearDateButton: {
    padding: scale(4),
  },
  resultsContainer: {
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(8),
  },
  resultsText: {
    fontSize: moderateScale(12),
    color: theme.colors.secondaryTextColor,
    fontFamily: "System",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(20),
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: verticalScale(60),
    paddingHorizontal: scale(32),
  },
  noResultsTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: theme.colors.primaryTextColor,
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
    fontFamily: "System",
  },
  noResultsSubtitle: {
    fontSize: moderateScale(14),
    color: theme.colors.secondaryTextColor,
    textAlign: "center",
    marginBottom: verticalScale(24),
    lineHeight: verticalScale(20),
    fontFamily: "System",
  },
  clearFiltersButton: {
    borderColor: theme.colors.primary,
    borderRadius: scale(8),
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(20),
  },
  calendarContainer: {
    width: "100%",
    maxWidth: scale(340),
    backgroundColor: theme.colors.surface,
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  calendarHeader: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(20),
  },
  calendarHeaderTitle: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "500",
    marginBottom: verticalScale(8),
    fontFamily: "System",
  },
  selectedDateText: {
    color: "white",
    fontSize: moderateScale(18),
    fontWeight: "600",
    fontFamily: "System",
  },
  calendarWrapper: {
    padding: scale(20),
    alignItems: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(20),
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    gap: scale(12),
  },
  cancelButton: {
    flex: 1,
    borderRadius: scale(8),
    borderColor: "#E0E0E0",
    backgroundColor: "transparent",
  },
  cancelButtonText: {
    color: theme.colors.secondaryTextColor,
    fontSize: moderateScale(14),
    fontWeight: "500",
    fontFamily: "System",
  },
  selectButton: {
    flex: 1,
    borderRadius: scale(8),
    backgroundColor: theme.colors.primary,
  },
  selectButtonText: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "600",
    fontFamily: "System",
  },
});
