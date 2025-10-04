import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { AddTenantRequest, EditTenantLeaseRequest, GetAllTenantResponse, GetTenantResponse, GetTenantsResponse, GlobalTenantSearchResponse, LeaseDataResponse } from "./types";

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
        const res = await axios.post(`${BACKEND_URL}/tenants/connect`, {
            tenantEmail: data.tenantEmail,
            apartmentId: data.apartmentId,
            startDate: data.startDate,
            endDate: data.endDate,
            monthlyRent: data.monthlyRent,
            securityDeposit: data.securityDeposit,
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
        if (isAxiosError(error) && error.response?.data) {
            throw new Error(error.response.data.message || "Failed to connect tenant");
        }
        throw new Error("Failed to connect tenant")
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
        console.log(JSON.stringify(res.data, null, 2));

        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting tenant")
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

export const getAllTenants = async (): Promise<GetAllTenantResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/tenants/search/global`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(res.data);
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        if (isAxiosError(error) && error.response?.data) {
            throw new Error(error.response.data.message || "Failed to get tenants");
        }
        throw new Error("Failed to get tenants")
    }
}