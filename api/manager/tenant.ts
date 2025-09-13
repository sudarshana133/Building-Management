import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { AddTenantRequest, GlobalTenantSearchResponse } from "./types";

export const searchTenantsFromApi = async (searchTerm: string): Promise<GlobalTenantSearchResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/tenants/search/global?searchText=${searchTerm}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Some error occured while searching tenants")
    }
}

export const connectTenantToProperty = async (data: AddTenantRequest) => {
    try {
        const token = await getToken();
        const res = await axios.post(`${BACKEND_URL}/tenants/connect`, {
            tenantEmail: data.tenantEmail,
            apartmentId: data.apartmentId,
            startDate: data.startDate,
            endDate: data.endDate,
            monthlyRent: data.monthlyRent,
            securityDeposit: data.securityDeposit
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(res.data)
        return res.data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Some error occured while connecting tenant to property")
    }
}