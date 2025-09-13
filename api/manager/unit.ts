import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { SearchMineUnitsResponse, UnoccupiedUnitsResponse } from "./types";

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