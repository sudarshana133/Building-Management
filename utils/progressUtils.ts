import { ProgressItem } from '@/types/maintenance';

export const formatProgressData = (progressArray: any[]): ProgressItem[] => {
    return progressArray.map((item, index) => ({
        id: item.id,
        status: item.currentStatus,
        title: getProgressTitle(item.updateType, item.currentStatus),
        date: formatProgressDate(item.timestamp),
        time: formatProgressTime(item.timestamp),
        description: item.notes || item.message || 'No additional details',
        updatedBy: item.updatedByName,
        role: item.updatedByRole,
        isLast: index === progressArray.length - 1,
    }));
};

export const getProgressTitle = (updateType: string, status: string): string => {
    switch (updateType.toLowerCase()) {
        case 'status_change':
            return getStatusDisplayName(status);
        default:
            return updateType.replace('_', ' ');
    }
};

export const getStatusDisplayName = (status: string): string => {
    switch (status) {
        case 'SUBMITTED':
            return 'Maintenance Request Submit';
        case 'IN_PROGRESS':
            return 'Visit Schedule';
        case 'RESOLVED':
            return 'Issue Resolved';
        case 'CANCELLED':
            return 'Request Cancelled';
        case 'OPEN':
            return 'Request Opened';
        default:
            return status.replace('_', ' ');
    }
};

export const formatProgressDate = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};

export const formatProgressTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
};
