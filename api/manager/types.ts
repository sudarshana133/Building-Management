import { LeaseSigningStatus } from "@/api/docusign/types";
import { STATUS } from "@/types/shared/maintenance";
import { Balcony, Furnished, Occupancy } from "@/types/unitdetail";
import { BaseResponse, MaintenancePhoto, UnitData } from "../types";

export interface AddPropertyResponse {
    data: {
        address: string;
        amenities: string | null;
        createdAt: string;
        id: string;
        name: string;
        propertyType: string;
        residentialType: string | null;
        totalFloors: number | null;
        totalUnits: number;
        updatedAt: string;
        yearBuilt: number | null;
    };
    errors: any | null;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface AddUnitResponse {
    data: UnitData;
    errors: any | null;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface PropertyData {
    address: string,
    id: string,
    name: string,
    propertyType: string,
    residentialType: string,
    totalUnits: number,
    occupiedUnits: number,
    vacantUnits: number,
    underMaintenanceUnits: number,
    imageUrls: string[] | null
}
export interface GetPropertyResponse {
    data: PropertyData[];
    errors: any | null;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface SearchMinePropertyResponse {
    data: PropertyData[];
    errors: any | null;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface SearchMineUnitsResponse {
    data: UnitData[];
    errors: any | null;
    message: string;
    path: string | null;
    success: boolean;
    timestamp: string;
}

export interface TenantData {
    accountActive: boolean;
    accountLockedUntil: string | null;
    accountNonLocked: boolean;
    accountStatus: string;
    createdAt: string;
    createdBy: string | null;
    dateOfBirth: string;
    email: string;
    emailVerificationToken: string | null;
    emailVerified: boolean;
    failedLoginAttempts: number;
    firstName: string;
    fullName: string;
    gender: string;
    id: string;
    lastLogin: string;
    lastName: string;
    passwordResetExpires: string | null;
    passwordResetToken: string | null;
    phone: string;
    phoneVerificationCode: string | null;
    phoneVerified: boolean;
    profileImageUrl: string | null;
    role: string;
    updatedAt: string;
    verificationComplete: boolean;
}
export interface GlobalTenantSearchResponse extends BaseResponse {
    data: TenantData[];
}

export interface AddTenantRequest {
    tenantEmail: string;
    apartmentId: string;
    startDate: string;
    endDate: string;
    monthlyRent: number;
    securityDeposit: number;
}

export interface UnoccupiedUnitsResponse extends BaseResponse {
    data: UnitData[];
}

export interface GetTenantsResponse extends BaseResponse {
    data: TenantDetail[];
}

export interface TenantDetail {
    apartmentId: string;
    isActive: boolean;
    lastPaidOn: string | null;
    notes: string | null;
    paymentFrequency: string;
    propertyAddress: string;
    propertyId: string;
    propertyName: string;
    rentAmount: number;
    rentEnd: string;
    rentStart: string;
    securityDeposit: number;
    tenantEmail: string;
    tenantId: string;
    tenantImage: string | null;
    tenantName: string;
    tenantPhone: string;
    unitName: string;
}

export interface GetAllMaitenanceRequestsResponse extends BaseResponse {
    data: MaintenanceRequest[];
}

export interface MaintenanceRequest {
    createdAt: string;
    description: string;
    id: string;
    managerInitiated: boolean;
    photos: MaintenancePhoto[] | null;
    priority: string;
    resolvedAt: string | null;
    scheduledAt: string | null;
    status: STATUS;
    submittedAt: string | null;
    title: string;
    updatedAt: string;
    updates: string | null;
}

export interface GetMaintenaceDetailResponse extends BaseResponse {
    data: MaintenanceRequestDetail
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

export interface GetTenantResponse extends BaseResponse {
    data: {
        tenantId: string;
        tenantName: string;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        accountStatus: string;
        createdAt: string;
        properties: TenantPropertyLease[];
        totalActiveLeases: number;
        totalProperties: number;
        totalMonthlyRent: number;
        photo: string | null;
    }
}

export interface TenantPropertyLease {
    connectionId: string;
    propertyId: string;
    propertyName: string;
    propertyType: string;
    propertyAddress: string;
    apartmentId: string;
    unitNumber: string;
    floor: number;
    bedrooms: number;
    bathrooms: number;
    squareFootage: number;
    occupancyStatus: string;
    furnished: string;
    leaseStartDate: string;
    leaseEndDate: string;
    leaseDuration: string;
    monthlyRent: number;
    securityDeposit: number;
    maintenanceCharges: number;
    paymentFrequency: string;
    notes: string | null;
    isActive: boolean;
    managerId: string;
    managerName: string;
    managerEmail: string;
    managerPhone: string;
    hasMaintenanceRequests: boolean;
    hasDocuments: boolean;
    utilityMeterNumbers: string;
    // DocuSign lease signing fields
    leaseDocumentUrl: string | null;
    docusignEnvelopeId: string | null;
    leaseSigningStatus: LeaseSigningStatus | null;
    docusignSentAt: string | null;
    docusignSignedAt: string | null;
    signedDocumentUrl: string | null;
}

export interface EditTenantLeaseRequest {
    startDate: string;
    endDate: string;
    monthlyRent: number;
    securityDeposit: number;
}

export interface LeaseDataResponse extends BaseResponse {
    data: {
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
        maintenanceCharges: number;
        managerEmail: string;
        managerId: string;
        managerName: string;
        managerPhone: string;
        occupancyStatus: string;
        paymentFrequency: string;
        propertyAddress: string;
        propertyId: string;
        propertyImages: string | null;
        propertyName: string;
        propertyType: string;
        rentAmount: number;
        securityDeposit: number;
        squareFootage: number;
        tenantEmail: string;
        tenantId: string;
        tenantName: string;
        tenantPhone: string;
        unitId: string;
        utilityMeterNumbers: string;
    };
}

export interface LatestOpenRequestMessage {
    tenantPhoto: string | null;
    tenantName: string;
    maintenanceRequestDescription: string;
    time: string;
}

export interface GetMaintenanceRequestsReponse extends BaseResponse {
    data: MaintenanceRequestDetail[];
}

export interface MaintenanceRequestDetail {
    id: string;
    title: string;
    description: string;
    priority: string;
    status: STATUS;
    apartmentUnitNumber: string;
    apartmentUnitType: string;
    apartmentId: string;
    serviceCategoryName: string;
    serviceCategoryId: string;
    requesterEmail: string;
    requesterId: string;
    requesterName: string;
    tenantEmail: string;
    tenantId: string;
    tenantName: string;
    tenantPhoto: string | null;
    assignedToEmail: string | null;
    assignedToId: string | null;
    assignedToName: string | null;
    landlordEmail: string;
    landlordId: string;
    landlordName: string;
    landlordPhone: string;
    managerInitiated: boolean;
    scheduledAt: string | null;
    submittedAt: string | null;
    resolvedAt: string | null;
    createdAt: string;
    updatedAt: string;
    photos: MaintenancePhoto[] | null;
    propertyAddress: string;
    landlordProfileImageUrl: string | null;
    managerUpdate: string | null;
}

export interface GetPropertyDetailResponse extends BaseResponse {
    data: {
        address: string;
        amenities: string | null;
        createdAt: string;
        id: string;
        name: string;
        propertyType: string;
        residentialType: string | null;
        totalFloors: number | null;
        totalUnits: number;
        updatedAt: string;
        yearBuilt: number | null;
        occupiedUnits: number;
        vacantUnits: number;
        imageUrls: string[] | null;
    };
}
export interface GetUnitsUnderPropertyResponse extends BaseResponse {
    data: UnitData[];
}

export interface DeleteUnitResponse extends BaseResponse {
    data: null;
}
export interface GetUnitDetailsResponse extends BaseResponse {
    data: UnitData;
}
export interface EditUnitDetails {
    unitNumber: string;
    unitType: string;
    floor: number;
    squareFootage: number;
    bedrooms: number;
    bathrooms: number;
    balcony: Balcony;
    furnished: Furnished;
    baseRent: number;
    baseSecurityDeposit: number;
    maintenanceCharges: number;
    occupancyStatus: Occupancy;
    utilityMeterNumbers: string;
    images: string[] | null;
}

export interface GetAllTenantResponse extends BaseResponse {
    data: TenantData[];
}

export interface GetUpcomingLeaseExpirationResponse extends BaseResponse {
    data: UpcomingLeaseExpirationData[];
}

export interface UpcomingLeaseExpirationData {
    createdAt: string;
    endDate: string;
    id: string;
    isActive: boolean;
    leaseDuration: string;
    leaseId: string;
    leaseStatus: string;
    managerEmail: string;
    managerId: string;
    managerName: string;
    monthlyRent: number;
    paymentFrequency: string | null;
    propertyName: string;
    propertyAddress: string;
    propertyId: string;
    propertyImage: string | null;
    apartmentId: string;
    securityDeposit: number;
    startDate: string;
    tenantEmail: string;
    tenantId: string;
    tenantName: string;
    tenantPhone: string;
    updatedAt: string;
    tenantPhoto: string | null;
    unitNumber: string;
    unitType: string;
    // DocuSign lease signing fields
    leaseSigningStatus: LeaseSigningStatus | null;
    leaseDocumentUrl: string | null;
}

export interface GetTenantsOfPropertyResponse extends BaseResponse {
    data: TenantOfPropertyData[] | null;
}

export interface TenantOfPropertyData {
    accountStatus: string | null;
    createdAt: string | null;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    photo: string | null;
    tenantId: string;
    tenantName: string;
    totalActiveLeases: number | null;
    totalMonthlyRent: number | null;
    totalProperties: number | null;
}

export interface GetRecentMaintenanceOfPropertyResponse extends BaseResponse {
    data: MaintenanceRequestDetail[];
}