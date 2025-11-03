import { STATUS } from "./shared/maintenance";

export interface MaintenanceRequestData {
    id: string;
    title: string;
    category: string;
    status: STATUS;
    apartment: {
        name: string;
        address: string;
    };
    submittedDate: string;
    lastUpdate: string;
    description: string;
    landlord: {
        name: string;
        email: string;
        phoneNumber: string;
        avatar: string | null
    };
    images: string[] | null;
    priority: string;
}

export interface ProgressItem {
    id: string;
    status: STATUS;
    title: string;
    date: string;
    time: string;
    description: string;
    updatedBy: string;
    role: string;
    isLast: boolean;
}

export type PRIORITIES = "ALL" | "HIGH" | "MEDIUM" | "LOW";

