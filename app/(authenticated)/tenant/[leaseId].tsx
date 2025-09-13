import { getLeaseFromId } from "@/api/tenant/leases";
import LeaseDetailCard from "@/components/authenticated/tenant/LeaseDetailCard";
import LeaseImageSlider from "@/components/authenticated/tenant/LeaseImageSlider";
import { dateFormatFromString } from "@/utils/date-format";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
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
  const [apartmentData, setApartmentData] = useState<ApartmentData | null>(
    null
  );
  const images = [
    require("@/assets/images/dummy/apartment-img1.png"),
    require("@/assets/images/dummy/apartment-img1.png"),
    require("@/assets/images/dummy/apartment-img1.png"),
  ];
  useEffect(() => {
    (async () => {
      try {
        const res = await getLeaseFromId(leaseId as string);
        const data = res.data;
        setApartmentData({
          id: data.apartmentId,
          name: data.propertyName,
          type: data.propertyType,
          address: data.propertyAddress,
          rent: data.rentAmount,
          currency: "$",
          // TODO -> UPDATE THIS period property
          period: data.leaseDuration,
          bedrooms: data.bedrooms,
          bathrooms: data.bathrooms,
          area: data.squareFootage,
          areaUnit: "sq ft",
          contact: {
            name: data.tenantName,
            email: data.tenantEmail,
            phone: data.tenantPhone,
            avatar: "",
          },
          lease: {
            id: data.leaseId,
            term: `${dateFormatFromString(
              data.leaseStartDate
            )} - ${dateFormatFromString(data.leaseEndDate)}`,
            duration: data.leaseDuration,
          },
          charges: {
            securityDeposit: data.securityDeposit,
            maintenanceCharges: data.maintenanceCharges,
            maintenancePeriod: "",
            utilityMeterNumber: data.utilityMeterNumbers,
          },
          unit: {
            id: data.unitId,
            floor: data.floor.toString(),
            status: data.occupancyStatus,
            furnished: data.furnished,
          },
        });
      } catch {
        setApartmentData(null);
      }
    })();
  }, [leaseId]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <LeaseImageSlider images={images} />
        {apartmentData !== null && <LeaseDetailCard data={apartmentData} />}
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
