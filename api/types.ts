export interface BaseResponse {
    errors: any;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}
export interface UnitData {
    balcony: string;
    bathrooms: number;
    bedrooms: number;
    createdAt: string;
    documents: string | null;
    floor: number;
    furnished: string;
    id: string;
    maintenanceCharges: number;
    occupancyStatus: string;
    rent: number;
    securityDeposit: number;
    squareFootage: number;
    tenantEmail: string | null;
    tenantName: string | null;
    tenantPhone: string | null;
    unitNumber: string;
    unitType: string;
    updatedAt: string;
    utilityMeterNumbers: string;
}
export interface MaintenancePhoto {
    id: string;
    photoData: string;
    fileName: string | null;
    contentType: string | null;
    description: string | null;
}