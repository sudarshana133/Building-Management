import { getAllPayments } from "@/api/tenant/payment";
import RentCard, {
  PayStatus,
} from "@/components/authenticated/tenant/RentCard";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { theme } from "@/styles/theme";
import { PaymentFilterType } from "@/types/payment";
import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CalendarPicker from "react-native-calendar-picker";
import { Button, Card, Chip, Searchbar } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface RentItem {
  id: string;
  propertyName: string;
  unitId: string;
  status: PayStatus;
  amount: number;
  dueDate: Date;
}

type FilterType = "All" | PayStatus;

const RentPayment = () => {
  const [rentItems, setRentItems] = useState<RentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDatePickerSelected, setIsDatePickerSelected] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const filterOptions: FilterType[] = ["All", "Paid", "Pending", "Overdue"];

  // Function to map FilterType to PaymentFilterType
  const mapFilterToApiType = (filter: FilterType): PaymentFilterType => {
    if (filter === "All") return "all";
    return filter.toLowerCase() as PaymentFilterType;
  };

  // Load payments data
  const loadPayments = async (filter: FilterType = "All") => {
    try {
      setLoading(true);
      setError(null);

      const apiFilter = mapFilterToApiType(filter);
      const data = await getAllPayments(apiFilter);

      // Transform API data to match RentItem interface
      const transformedData: RentItem[] = data.map((item: any) => ({
        id: item.id || String(Math.random()),
        propertyName:
          item.propertyName || item.property_name || "Unknown Property",
        unitId: item.unitId || item.unit_id || "Unit N/A",
        status: item.status as PayStatus,
        amount: item.amount || 0,
        dueDate: new Date(item.dueDate || item.due_date || Date.now()),
      }));

      setRentItems(transformedData);
    } catch (err) {
      console.error("Error loading payments:", err);
      setError("Failed to load payments");
      setRentItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount and when filter changes
  useEffect(() => {
    loadPayments(activeFilter);
  }, [activeFilter]);

  // Calculate total pending rent
  const totalPendingRent = useMemo(() => {
    return rentItems
      .filter((item) => item.status === "Pending")
      .reduce((sum, item) => sum + item.amount, 0);
  }, [rentItems]);

  // Filter rent items based on search query only (API handles status filtering)
  const filteredRentItems = useMemo(() => {
    let filtered = rentItems;

    // Apply client-side search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (item) =>
          item.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.unitId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [rentItems, searchQuery]);

  const getChipStyle = (filter: FilterType) => {
    const isActive = activeFilter === filter;
    return {
      backgroundColor: isActive ? theme.colors.primary : "#F5F5F5",
      borderColor: isActive ? theme.colors.primary : "#E0E0E0",
    };
  };

  const getChipTextStyle = (filter: FilterType) => {
    const isActive = activeFilter === filter;
    return {
      color: isActive ? "white" : "#666",
      fontWeight: (isActive ? "600" : "500") as "600" | "500",
    };
  };

  // Handle filter change
  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    // loadPayments will be called via useEffect
  };

  // Format selected date for display
  const formatSelectedDate = () => {
    if (startDate && endDate) {
      return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
    } else if (startDate) {
      return startDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    }
    return "Select date";
  };

  const handleDateSelection = () => {
    // Handle the selected date range here
    console.log("Selected date range:", { startDate, endDate });
    setIsDatePickerSelected(false);
    // TODO: Filter data based on date range
  };

  const handleCancel = () => {
    setStartDate(null);
    setEndDate(null);
    setIsDatePickerSelected(false);
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading payments...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button
          mode="contained"
          onPress={() => loadPayments(activeFilter)}
          style={styles.retryButton}
        >
          Retry
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {rentItems.length > 0 ? (
        <>
          {/* Summary Card */}
          <Card style={styles.summaryCard}>
            <Card.Content style={styles.summaryContent}>
              <View style={styles.summaryHeader}>
                <Text style={styles.summaryTitle}>Total Pending Rent</Text>
                <View style={styles.monthSelector}>
                  <Text style={styles.monthText}>This Month</Text>
                  <MaterialIcons
                    name="keyboard-arrow-down"
                    size={scale(18)}
                    color={theme.colors.primary}
                  />
                </View>
              </View>

              <Text style={styles.summaryAmount}>
                ${totalPendingRent.toLocaleString()}
              </Text>
              <Text style={styles.summaryDue}>Due: Jan 1, 2025</Text>

              <View style={styles.summaryButtons}>
                <Button
                  mode="outlined"
                  style={styles.setupButton}
                  labelStyle={styles.setupButtonText}
                  onPress={() => {}}
                >
                  Setup Auto...
                </Button>
                <Button
                  mode="contained"
                  style={styles.payNowButton}
                  labelStyle={styles.payNowButtonText}
                  onPress={() => {}}
                >
                  Pay Now
                </Button>
              </View>
            </Card.Content>
          </Card>

          {/* Filter Chips */}
          <View style={styles.filterContainer}>
            {filterOptions.map((filter) => (
              <Chip
                key={filter}
                style={[styles.filterChip, getChipStyle(filter)]}
                textStyle={[styles.filterChipText, getChipTextStyle(filter)]}
                onPress={() => handleFilterChange(filter)}
                rippleColor={"transparent"}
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
              iconColor="#666"
              placeholderTextColor="#999"
              right={() => (
                <TouchableOpacity
                  onPress={() => {
                    setIsDatePickerSelected(true);
                  }}
                >
                  <MaterialIcons
                    name="calendar-today"
                    size={scale(18)}
                    color={theme.colors.primary}
                    style={styles.calendarIcon}
                  />
                </TouchableOpacity>
              )}
            />
          </View>

          {/* Rent Cards */}
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {filteredRentItems.map((item) => (
              <RentCard
                key={item.id}
                propertyName={item.propertyName}
                unitId={item.unitId}
                status={item.status}
                amount={item.amount}
                dueDate={item.dueDate}
              />
            ))}
            {filteredRentItems.length === 0 && searchQuery && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No matching payments found</Text>
              </View>
            )}
          </ScrollView>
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
            image={require("@/assets/images/tenant/NoRentPayment.png")}
            title="No Payment Records Found"
            subtitle="You haven't made any rent payments yet. Start by making your first payment."
          />
        </View>
      )}

      {isDatePickerSelected && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={isDatePickerSelected}
          onRequestClose={handleCancel}
        >
          <View style={styles.modalContainer}>
            <View style={styles.calendarContainer}>
              {/* Header with selected date */}
              <View style={styles.calendarHeader}>
                <Text style={styles.calendarHeaderTitle}>Select date</Text>
                <View style={styles.selectedDateContainer}>
                  <Text style={styles.selectedDateText}>
                    {formatSelectedDate()}
                  </Text>
                </View>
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
                  height={verticalScale(320)}
                  todayBackgroundColor={theme.colors.primary}
                  selectedDayColor={theme.colors.primary}
                  selectedDayTextColor="#FFFFFF"
                  selectedRangeStyle={{
                    backgroundColor: theme.colors.primary + "20",
                  }}
                  textStyle={{
                    fontFamily: "System",
                    color: "#000000",
                  }}
                  monthTitleStyle={{
                    color: "#000000",
                    fontWeight: "600",
                    fontSize: moderateScale(14),
                  }}
                  yearTitleStyle={{
                    color: "#000000",
                    fontWeight: "600",
                    fontSize: moderateScale(14),
                  }}
                  previousTitleStyle={{
                    color: theme.colors.primary,
                    fontSize: moderateScale(14),
                  }}
                  nextTitleStyle={{
                    color: theme.colors.primary,
                    fontSize: moderateScale(14),
                  }}
                />
              </View>

              {/* Buttons */}
              <View style={styles.buttonContainer}>
                <Button
                  mode="outlined"
                  onPress={handleCancel}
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
                  Select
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
    backgroundColor: "#F5F5F5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  loadingText: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(14),
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: scale(32),
  },
  errorText: {
    fontSize: moderateScale(14),
    color: "#666",
    textAlign: "center",
    marginBottom: verticalScale(16),
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
  },
  summaryCard: {
    marginHorizontal: scale(16),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(12),
    backgroundColor: "white",
    borderRadius: scale(12),
    elevation: 2,
  },
  summaryContent: {
    padding: scale(20),
  },
  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  summaryTitle: {
    fontSize: moderateScale(14),
    color: "#666",
    fontWeight: "500",
  },
  monthSelector: {
    flexDirection: "row",
    alignItems: "center",
  },
  monthText: {
    fontSize: moderateScale(12),
    color: theme.colors.primary,
    fontWeight: "600",
    marginRight: scale(4),
  },
  summaryAmount: {
    fontSize: moderateScale(28),
    fontWeight: "700",
    color: "#333",
    marginBottom: verticalScale(4),
  },
  summaryDue: {
    fontSize: moderateScale(12),
    color: "#666",
    marginBottom: verticalScale(20),
  },
  summaryButtons: {
    flexDirection: "row",
    gap: scale(12),
  },
  setupButton: {
    flex: 1,
    borderRadius: scale(8),
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
    borderColor: "#E0E0E0",
  },
  setupButtonText: {
    color: theme.colors.primary,
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  payNowButton: {
    flex: 1,
    borderRadius: scale(8),
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  payNowButtonText: {
    color: "white",
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(16),
    gap: scale(8),
    flexWrap: "wrap",
  },
  filterChip: {
    height: verticalScale(32),
    borderRadius: scale(16),
    paddingHorizontal: scale(14),
    justifyContent: "center",
    alignItems: "center",
  },
  filterChipText: {
    fontSize: moderateScale(12),
    textAlign: "center",
    lineHeight: verticalScale(18),
  },
  searchContainer: {
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(8),
  },
  searchBar: {
    backgroundColor: "white",
    borderRadius: scale(12),
    elevation: 1,
  },
  searchInput: {
    fontSize: moderateScale(12),
  },
  calendarIcon: {
    marginRight: scale(12),
  },
  scrollView: {
    flex: 1,
    paddingTop: verticalScale(8),
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    fontSize: moderateScale(14),
    color: "#999",
    textAlign: "center",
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
    backgroundColor: "white",
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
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
    fontSize: moderateScale(12),
    fontWeight: "400",
    marginBottom: verticalScale(8),
  },
  selectedDateContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectedDateText: {
    color: "white",
    fontSize: moderateScale(20),
    fontWeight: "600",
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
    borderRadius: scale(25),
    borderColor: "#E0E0E0",
    backgroundColor: "transparent",
  },
  cancelButtonText: {
    color: "#666",
    fontSize: moderateScale(14),
    fontWeight: "500",
  },
  selectButton: {
    flex: 1,
    borderRadius: scale(25),
    backgroundColor: theme.colors.primary,
  },
  selectButtonText: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
});
