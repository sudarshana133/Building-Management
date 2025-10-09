import { Balcony, Furnished, Occupancy } from "@/types/unitdetail";

export interface BaseResponse {
    errors: any;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}
export interface UnitData {
    balcony: Balcony;
    bathrooms: number;
    bedrooms: number;
    createdAt: string;
    documents: string | null;
    floor: number;
    furnished: Furnished;
    id: string;
    maintenanceCharges: number;
    occupancyStatus: Occupancy;
    rent: number;
    securityDeposit: number;
    squareFootage: number;
    tenantEmail: string | null;
    tenantName: string | null;
    tenantPhone: string | null;
    tenantId: string | null;
    unitNumber: string;
    unitType: string;
    updatedAt: string;
    utilityMeterNumbers: string;
    connectionId: string | null;
    imageUrls: string[] | null;
}
export interface MaintenancePhoto {
    id: string;
    photoData: string;
    fileName: string | null;
    contentType: string | null;
    description: string | null;
}