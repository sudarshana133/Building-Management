import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { GetLeaseReponse, GetTenantLeasesResponse } from "./types";

export const getTenantLeases = async (): Promise<GetTenantLeasesResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/my-properties`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting tenant properties")
    }
}

export const getLeaseFromId = async (leaseId: string): Promise<GetLeaseReponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/lease/${leaseId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(res.data)
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting lease details")
    }
}