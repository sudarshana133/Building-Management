import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { CreateMaintenanceRequestData, GetApartmentsResponse, GetMaintenaceDetailResponse, GetMaintenanceDashboardSummaryResponse, GetMaintenanceProgressResponse, GetMaintenanceRequestsResponse, GetServiceCategoriesResponse } from "./types";

export const getServiceCategories = async (): Promise<GetServiceCategoriesResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/categories`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting service categories")
    }
}

export const createMaintenanceRequest = async (data: CreateMaintenanceRequestData) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        await axios.post(`${BACKEND_URL}/maintenance/requests`,
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
            });
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting service categories")
    }
}

export const getApartmentsOfTenant = async (): Promise<GetApartmentsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/apartments`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting service categories")
    }
}

export const getMaintenanceRequests = async (): Promise<GetMaintenanceRequestsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenant/dashboard/maintenance/my-requests`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(JSON.stringify(res.data, null, 2))
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting maintenance requests");
    }
}

export const getMaintenanceDashboardSummary = async (): Promise<GetMaintenanceDashboardSummaryResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenant/dashboard/maintenance/summary`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting maintenance requests");
    }
}

// Get the maintenace details
export const getMaintenanceDetail = async (maintenanceId: string): Promise<GetMaintenaceDetailResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/details`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting maintenance details");
    }
}

export const getMaintenanceProgress = async (maintenanceId: string): Promise<GetMaintenanceProgressResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/progress`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting maintenance history");
    }
}