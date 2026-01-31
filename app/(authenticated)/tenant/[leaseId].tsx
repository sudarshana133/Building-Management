import { getLeaseFromId } from "@/api/tenant/leases";
import { PropertyImage } from "@/api/tenant/types";
import LeaseDetailCard from "@/components/authenticated/tenant/LeaseDetailCard";
import LeaseImageSlider from "@/components/authenticated/tenant/LeaseImageSlider";
import LeaseSigningAction from "@/components/authenticated/tenant/LeaseSigningAction";
import { theme } from "@/styles/theme";
import { dateFormatFromString } from "@/utils/date-format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale } from "react-native-size-matters";

export interface ApartmentData {
  id: string;
  name: string;
  type: string;
  address: string;
  rent: number;
  currency: string;
  period: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  contact: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
  };
  lease: {
    id: string;
    term: string;
    duration: string;
  };
  charges: {
    securityDeposit: number;
    maintenanceCharges: number;
    maintenancePeriod: string;
    utilityMeterNumber: string;
  };
  unit: {
    id: string;
    floor: string;
    status: string;
    furnished: string;
  };
  images: PropertyImage[] | null;
}

interface LoadingState {
  isLoading: boolean;
  error: string | null;
  hasRetried: boolean;
}

const LeaseDetails = () => {
  const { leaseId } = useLocalSearchParams<{ leaseId: string }>();
  const router = useRouter();

  const [apartmentData, setApartmentData] = useState<ApartmentData | null>(
    null,
  );
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    error: null,
    hasRetried: false,
  });

  // Safe date formatting with error handling
  const safeFormatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return "N/A";
    try {
      return dateFormatFromString(dateString);
    } catch (error) {
      console.warn("Date formatting error:", error);
      return dateString; // Return original string as fallback
    }
  };

  // Validate required API response fields
  const validateApiResponse = (data: any): boolean => {
    const requiredFields = [
      "apartmentId",
      "propertyName",
      "propertyType",
      "propertyAddress",
      "rentAmount",
      "bedrooms",
      "bathrooms",
      "squareFootage",
      "leaseId",
    ];

    return requiredFields.every(
      (field) => data && data[field] !== undefined && data[field] !== null,
    );
  };

  const fetchLeaseData = async (retryCount: number = 0) => {
    // Validate leaseId parameter
    if (!leaseId || typeof leaseId !== "string" || leaseId.trim() === "") {
      setLoadingState({
        isLoading: false,
        error: "Invalid lease ID provided",
        hasRetried: false,
      });
      return;
    }

    setLoadingState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const res = await getLeaseFromId(leaseId.trim());

      // Check if response exists and has data
      if (!res || !res.data) {
        throw new Error("No lease data received from server");
      }

      const data = res.data;

      // Validate required fields
      if (!validateApiResponse(data)) {
        throw new Error("Invalid or incomplete lease data received");
      }

      const formattedData: ApartmentData = {
        id: data.apartmentId || "",
        name: data.propertyName || "Unknown Property",
        type: data.propertyType || "Unknown",
        address: data.propertyAddress || "Address not available",
        rent: typeof data.rentAmount === "number" ? data.rentAmount : 0,
        currency: "$",
        period: "month",
        bedrooms: typeof data.bedrooms === "number" ? data.bedrooms : 0,
        bathrooms: typeof data.bathrooms === "number" ? data.bathrooms : 0,
        area: typeof data.squareFootage === "number" ? data.squareFootage : 0,
        areaUnit: "sq ft",
        contact: {
          name: data.managerName || "N/A",
          email: data.managerEmail || "N/A",
          phone: data.managerPhone || "N/A",
          avatar: "",
        },
        lease: {
          id: data.leaseId || "",
          term: `${safeFormatDate(data.leaseStartDate)} - ${safeFormatDate(
            data.leaseEndDate,
          )}`,
          duration: data.leaseDuration || "N/A",
        },
        charges: {
          securityDeposit:
            typeof data.securityDeposit === "number" ? data.securityDeposit : 0,
          maintenanceCharges:
            typeof data.maintenanceCharges === "number"
              ? data.maintenanceCharges
              : 0,
          maintenancePeriod: "",
          utilityMeterNumber: data.utilityMeterNumbers || "N/A",
        },
        unit: {
          id: data.unitId || "",
          floor: data.floor ? data.floor.toString() : "N/A",
          status: data.occupancyStatus || "Unknown",
          furnished: data.furnished || "Unknown",
        },
        images: data.propertyImages,
      };

      setApartmentData(formattedData);
      setLoadingState({
        isLoading: false,
        error: null,
        hasRetried: false,
      });
    } catch (error) {
      console.error("Error fetching lease data:", error);

      let errorMessage = "Unable to load lease details";

      if (error instanceof Error) {
        if (error.message.includes("Network")) {
          errorMessage = "Network error. Please check your connection.";
        } else if (error.message.includes("timeout")) {
          errorMessage = "Request timeout. Please try again.";
        } else if (error.message.includes("401")) {
          errorMessage = "Authentication required. Please log in again.";
        } else if (error.message.includes("403")) {
          errorMessage = "Access denied for this lease.";
        } else if (error.message.includes("404")) {
          errorMessage = "Lease not found.";
        } else {
          errorMessage = error.message;
        }
      }

      setLoadingState({
        isLoading: false,
        error: errorMessage,
        hasRetried: retryCount > 0,
      });
      setApartmentData(null);
    }
  };

  const handleRetry = () => {
    fetchLeaseData(1);
  };

  const handleGoBack = () => {
    router.back();
  };

  useEffect(() => {
    fetchLeaseData();
  }, [leaseId]);

  // Loading state
  if (loadingState.isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#0066CC" />
          <Text style={styles.loadingText}>Loading lease details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (loadingState.error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorTitle}>Oops!</Text>
          <Text style={styles.errorText}>{loadingState.error}</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Empty state (no data after successful fetch)
  if (!apartmentData) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <Text style={styles.emptyTitle}>No Data Available</Text>
          <Text style={styles.emptyText}>
            Lease details could not be found.
          </Text>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <LeaseImageSlider images={apartmentData.images} />
        {/* Lease Signing Action */}
        <LeaseSigningAction connectionId={leaseId} />
        <LeaseDetailCard data={apartmentData} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default LeaseDetails;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: scale(5),
    gap: scale(20),
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: scale(20),
  },
  loadingText: {
    marginTop: scale(16),
    fontSize: scale(16),
    color: "#666",
    textAlign: "center",
  },
  errorTitle: {
    fontSize: scale(24),
    fontWeight: "bold",
    color: "#E53E3E",
    marginBottom: scale(8),
    textAlign: "center",
  },
  errorText: {
    fontSize: scale(16),
    color: "#666",
    textAlign: "center",
    marginBottom: scale(24),
    lineHeight: scale(22),
  },
  emptyTitle: {
    fontSize: scale(24),
    fontWeight: "bold",
    color: "#333",
    marginBottom: scale(8),
    textAlign: "center",
  },
  emptyText: {
    fontSize: scale(16),
    color: "#666",
    textAlign: "center",
    marginBottom: scale(24),
  },
  buttonContainer: {
    flexDirection: "row",
    gap: scale(12),
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: scale(24),
    paddingVertical: scale(12),
    borderRadius: scale(8),
  },
  retryButtonText: {
    color: "#fff",
    fontSize: scale(16),
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "#f7f7f7",
    paddingHorizontal: scale(24),
    paddingVertical: scale(12),
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: "#ddd",
  },
  backButtonText: {
    color: "#333",
    fontSize: scale(16),
    fontWeight: "600",
  },
});
