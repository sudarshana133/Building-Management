import MaintenanceCard from "@/components/authenticated/tenant/MaintenanceCard";
import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { maintenanceData } from "@/dummy/maintenance";
import { theme } from "@/styles/theme";
import React, { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import { Chip, Searchbar, Surface, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceRequest {
  id: string;
  title: string;
  status: string;
  category: string;
  description: string;
  images: string[];
  submittedDate: string;
  managerUpdate?: string;
}

const Maintenance = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { stats, maintenanceRequests, categories } = maintenanceData;

  const filteredRequests = maintenanceRequests.filter(
    (request: MaintenanceRequest) => {
      const matchesFilter =
        selectedFilter === "All" || request.status === selectedFilter;
      const matchesSearch =
        request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    }
  );

  const renderStatsCard = (title: string, value: number, subtitle: string) => (
    <Surface style={styles.statsCard} elevation={1}>
      <Text style={styles.statsValue}>{value}</Text>
      <Text style={styles.statsTitle}>{subtitle}</Text>
    </Surface>
  );

  const renderMaintenanceCard = ({ item }: { item: MaintenanceRequest }) => (
    <MaintenanceCard
      title={item.title}
      status={item.status}
      category={item.category}
      description={item.description}
      images={item.images}
      submittedDate={item.submittedDate}
      managerUpdate={item.managerUpdate}
    />
  );

  return (
    <View style={styles.container}>
      {maintenanceRequests.length > 0 ? (
        <>
          {/* Stats Section */}
          <View style={styles.statsContainer}>
            <View style={styles.statsRow}>
              {renderStatsCard(
                "Open",
                stats.openRequests,
                "Open Maintenance Request"
              )}
              {renderStatsCard("In Progress", stats.inProgress, "In Progress")}
            </View>
            <View style={styles.statsRow}>
              {renderStatsCard("Submitted", stats.submitted, "Submitted")}
              {renderStatsCard("Resolved", stats.resolved, "Resolved")}
            </View>
          </View>

          {/* Filter Chips */}
          <View style={styles.filtersContent}>
            {categories.map((category: string) => (
              <Chip
                key={category}
                mode={selectedFilter === category ? "flat" : "outlined"}
                onPress={() => setSelectedFilter(category)}
                style={[
                  styles.filterChip,
                  selectedFilter === category && styles.selectedChip,
                ]}
                textStyle={[
                  styles.chipText,
                  selectedFilter === category && styles.selectedChipText,
                ]}
              >
                {category}
              </Chip>
            ))}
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
              elevation={5}
            />
          </View>

          {/* Maintenance Cards List */}
          <FlatList
            data={filteredRequests}
            renderItem={renderMaintenanceCard}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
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
            title="No maintenance Requests"
            subtitle="All good for now! Create a new request if something needs attention."
          />
        </View>
      )}
    </View>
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
    paddingBottom: verticalScale(8),
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  statsCard: {
    flex: 0.48,
    padding: scale(16),
    borderRadius: scale(12),
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  statsValue: {
    fontSize: moderateScale(28),
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: verticalScale(4),
  },
  statsTitle: {
    fontSize: moderateScale(12),
    color: "#666",
    textAlign: "center",
    lineHeight: verticalScale(16),
  },
  filtersContainer: {
    paddingVertical: verticalScale(8),
  },
  filtersContent: {
    paddingHorizontal: scale(16),
    flexDirection: "row",
    flexWrap: "wrap",
  },
  filterChip: {
    marginRight: scale(8),
    backgroundColor: "#EBEFFA",
    borderColor: "#2F61D5",
    borderRadius: scale(20),
    marginVertical: scale(2),
  },
  selectedChip: {
    backgroundColor: "#2F61D5",
    borderColor: "#2F61D5",
  },
  chipText: {
    fontSize: moderateScale(12),
    color: "#2F61D5",
  },
  selectedChipText: {
    color: "#FFFFFF",
  },
  searchContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
  },
  searchBar: {
    backgroundColor: "#FFFFFF",
    borderRadius: scale(40),
  },
  searchInput: {
    fontSize: moderateScale(14),
  },
  listContainer: {
    paddingBottom: verticalScale(20),
  },
});
