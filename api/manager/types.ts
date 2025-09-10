import { BaseResponse, UnitData } from "../types";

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
    data: {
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
    };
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
    propertyName: string;
    unitName: string;
    startDate: string;
    endDate: string;
    monthlyRent: number;
    securityDeposit: number;
}