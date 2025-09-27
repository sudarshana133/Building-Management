import { STATUS } from "@/types/shared/maintenance";
import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { GetAllMaitenanceRequestsResponse, GetMaintenaceDetailResponse, GetMaintenanceProgressResponse } from "./types";

export const getOpenRequestCount = async (): Promise<number> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required")
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/requests/status/OPEN`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data.data.length;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting open request count")
    }
}

export const getAllMaintenanceRequests = async (): Promise<GetAllMaitenanceRequestsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required")
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/requests`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        console.log(JSON.stringify(error))
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get the requests");
    }
}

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

export const updateMaintenanceProgress = async (maintenanceId: string, status: STATUS, notes: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(`${BACKEND_URL}/maintenance/requests/${maintenanceId}/status`, {
            status,
            notes
        },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while updating maintenance progress");
    }
}