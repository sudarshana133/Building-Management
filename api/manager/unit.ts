import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { DeleteUnitResponse, EditUnitDetails, GetUnitDetailsResponse, SearchMineUnitsResponse, UnoccupiedUnitsResponse } from "./types";

export const searchMineUnits = async (searchTerm: string): Promise<SearchMineUnitsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get<SearchMineUnitsResponse>(`${BACKEND_URL}/apartments/search?searchText=${searchTerm}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Error searching for units");
    }
}

export const unoccupiedUnits = async (): Promise<UnoccupiedUnitsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/apartments/unoccupied`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Error while getting the units");
    }
}

export const deleteUnit = async (unitId: string): Promise<DeleteUnitResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.delete(`${BACKEND_URL}/apartments/${unitId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Error while deleting the unit");
    }
}

export const getUnitDetails = async (unitId: string): Promise<GetUnitDetailsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }

        const res = await axios.get(`${BACKEND_URL}/apartments/${unitId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Error while getting the unit details");
    }
}

export const deleteTenantFromUnitId = async (unitId: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.delete(`${BACKEND_URL}/apartments/${unitId}/tenant`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while deleting the teanant")
    }
}
export const editUnit = async (data: EditUnitDetails, unitId: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(`${BACKEND_URL}/apartments/${unitId}`, data, {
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
        throw new Error("Some error occured while editing unit")
    }
}