import { getTenantLeases } from "@/api/tenant/leases";
import { LeaseDetail } from "@/api/tenant/types";
import DropDown from "@/components/ui/DropDown";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

const RentPaymentScreenLeaseSelector = ({
  onSelectLease,
}: {
  onSelectLease: (lease: LeaseDetail) => void;
}) => {
  const [leases, setLeases] = useState<LeaseDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLease, setSelectedLease] = useState<LeaseDetail | null>(null);

  useEffect(() => {
    const fetchLeases = async () => {
      setLoading(true);
      try {
        const response = await getTenantLeases();
        setLeases(response.data);
        if (response.data.length > 0) {
          setSelectedLease(response.data[0]);
          onSelectLease(response.data[0]);
        }
      } catch {
        setLeases([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLeases();
  }, [onSelectLease]);

  const handleSelectLease = (lease: LeaseDetail) => {
    setSelectedLease(lease);
    onSelectLease(lease);
  };

  if (loading) return null; // Use ActivityIndicator in your full screen

  return (
    <View style={styles.dropdownContainer}>
      <DropDown<LeaseDetail>
        data={leases}
        isSearchable={leases.length > 6}
        onSelecteItem={handleSelectLease}
        label="unitNumber"
        placeholder="Select Unit"
        searchPlaceholder="Search units..."
        selectedValue={selectedLease?.unitNumber ?? null}
        emptyListMessage="No units available"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownContainer: {
    padding: 16,
    backgroundColor: "#F5F5F5",
  },
});

export default RentPaymentScreenLeaseSelector;
