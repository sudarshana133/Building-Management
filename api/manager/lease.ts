import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { EditTenantLeaseRequest, GetUpcomingLeaseExpirationResponse, LeaseDataResponse } from "./types";

export const getUpcomingLeaseExpiration = async (months: number): Promise<GetUpcomingLeaseExpirationResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/leases/expiring-soon?months=${months}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed retreive upcoming lease expiration")
    }
}

export const getLeaseData = async (leaseConnectionId: string): Promise<LeaseDataResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/leases/${leaseConnectionId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        if (isAxiosError(error) && error.response?.data) {
            throw new Error(error.response.data.message || "Failed to edit tenant lease");
        }
        throw new Error("Failed to edit tenant lease")
    }
}

export const editTenantLease = async (data: EditTenantLeaseRequest, leaseConnectionId: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(`${BACKEND_URL}/leases/${leaseConnectionId}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        if (isAxiosError(error) && error.response?.data) {
            throw new Error(error.response.data.message || "Failed to edit tenant lease");
        }
        throw new Error("Failed to edit tenant lease")
    }
}