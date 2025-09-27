import { getMaintenanceDetail, getMaintenanceProgress } from '@/api/manager/maintenance';
import { MaintenanceRequestData, ProgressItem } from '@/types/maintenance';
import { formatProgressData } from '@/utils/progressUtils';
import { useEffect, useState } from 'react';

export const useMaintenanceDetail = (maintenanceId: string) => {
    const [maintenanceData, setMaintenanceData] = useState<MaintenanceRequestData | null>(null);
    const [progressData, setProgressData] = useState<ProgressItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setError(null);
            setLoading(true);

            const [detailRes, progressRes] = await Promise.all([
                getMaintenanceDetail(maintenanceId),
                getMaintenanceProgress(maintenanceId),
            ]);

            // Transform and set maintenance data
            const data = detailRes.data;
            setMaintenanceData({
                id: data.id,
                title: data.apartmentUnitNumber,
                category: data.serviceCategoryName,
                apartment: {
                    name: data.apartmentUnitNumber,
                    address: '789 Maple Street, Denver, CO 80202, USA',
                },
                submittedDate: data.createdAt,
                lastUpdate: data.updatedAt,
                description: data.description,
                status: data.status,
                type: data.apartmentUnitType,
                priority: data.priority,
                landlord: {
                    name: data.landlordName,
                    email: data.landlordEmail,
                    phoneNumber: data.landlordPhone,
                },
                images: data.photos?.map((photo: { photoData: string }) => photo.photoData) ?? null,
            });

            // Transform and set progress data
            const sortedProgress = progressRes.data.sort(
                (a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
            );
            const formattedProgress = formatProgressData(sortedProgress);
            setProgressData(formattedProgress);
        } catch {
            setError('Failed to load maintenance details. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (maintenanceId) {
            fetchData();
        }
    }, [maintenanceId]);

    return {
        maintenanceData,
        progressData,
        loading,
        error,
        refetch: fetchData,
    };
};
