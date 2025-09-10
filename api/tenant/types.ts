import { BaseResponse, UnitData } from "../types";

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
    photos?: string[]
}

export interface GetApartmentsResponse extends BaseResponse {
    data: UnitData[];
}