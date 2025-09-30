import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { AddTenantRequest, GetTenantResponse, GetTenantsResponse, GlobalTenantSearchResponse } from "./types";

export const searchTenantsFromApi = async (searchTerm: string): Promise<GlobalTenantSearchResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/search/global?searchText=${searchTerm}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while searching tenants")
    }
}

export const connectTenantToProperty = async (data: AddTenantRequest) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        // HIGH RISK -> REMOVE THE paymentFrequency field from here
        const res = await axios.post(`${BACKEND_URL}/tenants/connect`, {
            tenantEmail: data.tenantEmail,
            apartmentId: data.apartmentId,
            startDate: data.startDate,
            endDate: data.endDate,
            monthlyRent: data.monthlyRent,
            securityDeposit: data.securityDeposit,
            paymentFrequency: "Monthly"
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while connecting tenant to property")
    }
}

export const getTenants = async (): Promise<GetTenantsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/connections`, {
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
        throw new Error("Some error occured while getting tenants")
    }
}

export const getTenant = async (tenantId: string): Promise<GetTenantResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/details/${tenantId}`, {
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
        throw new Error("Some error occured while getting tenant")
    }
}