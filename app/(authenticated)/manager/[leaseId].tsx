import LeaseDetailCard from "@/components/authenticated/tenant/LeaseDetailCard";
import LeaseImageSlider from "@/components/authenticated/tenant/LeaseImageSlider";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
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
}

const LeaseDetails = () => {
  const { leaseId } = useLocalSearchParams();
  const apartmentData: ApartmentData = {
    id: "apt-001",
    name: "Sunset Apartments",
    type: "Apartment",
    address: "789 Maple Street, Denver, CO 80202, USA",
    rent: 600,
    currency: "$",
    period: "month",
    bedrooms: 2,
    bathrooms: 3,
    area: 1500,
    areaUnit: "sq ft",
    contact: {
      name: "Same Kane",
      email: "samekane23@gmail.com",
      phone: "(303) 555-6213",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    lease: {
      id: "LEASE-2025-0001",
      term: "Jan 1, 2024 - Dec 31, 2024",
      duration: "1 Year",
    },
    charges: {
      securityDeposit: 500,
      maintenanceCharges: 50,
      maintenancePeriod: "month",
      utilityMeterNumber: "785-0021-891",
    },
    unit: {
      id: "A-101",
      floor: "1st",
      status: "Occupied",
      furnished: "Semi",
    },
  };
  const images = [
    require("@/assets/images/dummy/apartment-img1.png"),
    require("@/assets/images/dummy/apartment-img1.png"),
    require("@/assets/images/dummy/apartment-img1.png"),
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <LeaseImageSlider images={images} />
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
    padding: scale(16),
    gap: scale(20),
  },
});
