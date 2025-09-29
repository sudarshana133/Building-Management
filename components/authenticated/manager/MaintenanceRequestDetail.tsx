import { updateMaintenanceProgress } from "@/api/manager/maintenance";
import ToastHelper from "@/components/ui/Toast";
import { useMaintenanceDetail } from "@/hooks/useMaintenanceDetail";
import { STATUS } from "@/types/shared/maintenance";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import {
  ApartmentInfo,
  DateSection,
  DescriptionCard,
  ErrorState,
  LandlordCard,
  LoadingSkeleton,
  MaintenanceDetailHeader,
  MaintenanceTimeline,
} from "./maintenanceDetail";
import MaintenanceImageCarousel from "./maintenanceDetail/MaintenanceImageCarousel";
import MaintenanceNotesModal from "./maintenanceDetail/MaintenanceNotesModal";

interface Props {
  maintenanceId: string;
  onRefresh?: () => void;
  setRefetchFunction?: (fn: () => Promise<void>) => void;
}

export const MaintenanceRequestDetail: React.FC<Props> = ({
  maintenanceId,
  onRefresh,
  setRefetchFunction,
}) => {
  const { maintenanceData, progressData, loading, error, refetch } =
    useMaintenanceDetail(maintenanceId);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<STATUS | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (setRefetchFunction) {
      setRefetchFunction(refetch);
    }
  }, [refetch, setRefetchFunction]);

  const handleStatusChange = async (status: STATUS | null, notes: string) => {
    if (!status) return;
    setUpdating(true);
    try {
      await updateMaintenanceProgress(maintenanceId, status, notes);
      ToastHelper.success({ title: "Status updated successfully!" });
      setIsModalOpen(false);
      setSelectedStatus(null);
      if (onRefresh) onRefresh();
    } catch {
      ToastHelper.error({ title: "Update Failed" });
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  if (!maintenanceData) {
    return null;
  }

  return (
    <View style={styles.container}>
      {maintenanceData.images && (
        <MaintenanceImageCarousel
          images={maintenanceData.images.map((url) => ({ uri: url }))}
          height={verticalScale(250)}
        />
      )}

      <View style={styles.unitDetailsContainer}>
        <MaintenanceDetailHeader
          title={maintenanceData.title}
          category={maintenanceData.category}
          status={maintenanceData.status}
          priority={maintenanceData.priority}
          currentStatus={maintenanceData.status}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          setIsModalOpen={setIsModalOpen}
        />
        <ApartmentInfo
          type={maintenanceData.type}
          address={maintenanceData.apartment.address}
        />
        <DateSection
          submittedDate={maintenanceData.submittedDate}
          lastUpdate={maintenanceData.lastUpdate}
        />
      </View>

      <LandlordCard landlord={maintenanceData.landlord} />

      <DescriptionCard description={maintenanceData.description} />

      <MaintenanceTimeline progressData={progressData} />

      {/* Modal for status update */}
      {isModalOpen && (
        <MaintenanceNotesModal
          status={selectedStatus}
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          onSubmit={handleStatusChange}
          loading={updating}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  unitDetailsContainer: {
    backgroundColor: "#fff",
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    borderRadius: scale(12),
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
});

export default MaintenanceRequestDetail;
