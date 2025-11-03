import { STATUS } from "@/types/shared/maintenance";
import { BaseResponse, MaintenancePhoto, UnitData } from "../types";

export interface GetServiceCategoriesResponse {
    data: ServiceCategory[];
    errors: any;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface ServiceCategory {
    createdAt: string;
    description: string;
    id: string;
    name: string;
    updatedAt: string | null;
}

export interface CreateMaintenanceRequestData {
    apartmentId: string;
    serviceCategoryId: string;
    description: string;
    priority: string;
    photos?: string[];
    title?: string;
}

export interface GetApartmentsResponse extends BaseResponse {
    data: UnitData[];
}

export interface LeaseDetail {
    apartmentId: string;
    connectionId: string;
    propertyName: string;
    propertyId: string;
    propertyAddress: string;
    startDate: string;
    endDate: string;
    monthlyRent: number;
    securityDeposit: number;
    notes: string | null;
    isActive: boolean;
    managerEmail: string;
    managerName: string;
    managerPhone: string;
    createdAt: string;
    updatedAt: string;
    unitId: string;
    unitNumber: string;
}
export interface GetTenantLeasesResponse extends BaseResponse {
    data: LeaseDetail[]
}

export interface PropertyImage {
    imageId: string;
    imageUrl: string;
    imageData: string | null;
    imageName: string | null;
    description: string | null;
    displayOrder: number;
    primary: boolean;
}

export interface LeaseData {
    apartmentId: string;
    bathrooms: number;
    bedrooms: number;
    connectionId: string;
    floor: number;
    furnished: string;
    hasDocuments: boolean;
    hasMaintenanceRequests: boolean;
    leaseDuration: string;
    leaseEndDate: string;
    leaseId: string;
    leaseStartDate: string;
    managerEmail: string;
    managerId: string;
    managerName: string;
    managerPhone: string;
    maintenanceCharges: number;
    occupancyStatus: string;
    propertyAddress: string;
    propertyId: string;
    propertyImages: PropertyImage[] | null;
    propertyName: string;
    propertyType: string;
    rentAmount: number;
    paymentFrequency: string;
    securityDeposit: number;
    squareFootage: number;
    tenantEmail: string;
    tenantId: string;
    tenantName: string;
    tenantPhone: string;
    unitId: string;
    utilityMeterNumbers: string;
}

export interface GetLeaseReponse extends BaseResponse {
    data: LeaseData;
}

export interface GetMaintenanceRequestsResponse extends BaseResponse {
    data: MaintenanceRequest[];
}

export interface MaintenanceRequest {
    apartmentUnitNumber: string;
    assignedToEmail: string | null;
    createdAt: string;
    description: string;
    id: string;
    priority: string;
    requesterEmail: string;
    resolvedAt: string | null;
    scheduledAt: string | null;
    serviceCategoryName: string;
    status: STATUS;
    submittedAt: string | null;
    tenantEmail: string;
    title: string | null;
    apartmentUnitType: string;
    apartmentId: string;
    serviceCategoryId: string;
    requesterId: string;
    requesterName: string;
    tenantId: string;
    tenantName: string;
    landlordEmail: string;
    managerUpdate: string | null;
    updatedAt: string;
    photos: MaintenancePhoto[] | null;
}

export enum Priority {
    HIGH = "HIGH",
    MEDIUM = "MEDIUM",
    LOW = "LOW",
}

export interface GetMaintenanceDashboardSummaryResponse extends BaseResponse {
    data: {
        recentRequests: MaintenanceRequest[];
        priorityBreakdown: Record<Priority, number>;
        totalRequests: number;
        statusBreakdown: Record<STATUS, number>;
    }
}

export interface GetMaintenaceDetailResponse extends BaseResponse {
    data: {
        apartmentId: string;
        apartmentUnitNumber: string;
        apartmentUnitType: string;
        assignedToEmail: string | null;
        assignedToId: string | null;
        assignedToName: string | null;
        createdAt: string;
        description: string;
        id: string;
        managerInitiated: boolean;
        landlordEmail: string;
        landlordId: string;
        landlordName: string;
        landlordPhone: string;
        photos: MaintenancePhoto[] | null;
        priority: string;
        progressHistory: any[];
        requesterEmail: string;
        requesterId: string;
        requesterName: string;
        resolvedAt: string | null;
        scheduledAt: string | null;
        serviceCategoryId: string;
        serviceCategoryName: string;
        status: STATUS;
        submittedAt: string | null;
        tenantEmail: string;
        tenantId: string;
        tenantName: string;
        title: string | null;
        updatedAt: string;
        landlordProfileImageUrl: string | null;
        propertyAddress: string;
    };
}

export interface GetMaintenanceProgressResponse extends BaseResponse {
    data: MaintenanceProgress[];
}

export interface MaintenanceProgress {
    currentStatus: STATUS;
    id: string;
    maintenanceRequestId: string;
    message: string;
    notes: string | null;
    timestamp: string;
    updateType: string;
    updatedByEmail: string;
    updatedById: string;
    updatedByName: string;
    updatedByRole: string;
}

export interface PaymentDetailsData {
    connectionId: string;
    latePaymentCharges: number;
    leaseId: string;
    paymentFrequency: string | null;
    propertyName: string;
    rentAmount: number;
    securityDeposit: number;
    tenantEmail: string;
    tenantId: string;
    tenantName: string;
    tenantPhone: string;
    totalPayableAmount: number;
}

export interface GetPaymentDetailsFromLeaseId extends BaseResponse {
    data: PaymentDetailsData;
}