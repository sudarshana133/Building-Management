import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { SearchMineUnitsResponse, UnoccupiedUnitsResponse } from "./types";

export const searchMineUnits = async (searchTerm: string): Promise<SearchMineUnitsResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get<SearchMineUnitsResponse>(`${BACKEND_URL}/apartments/search?searchText=${searchTerm}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Error searching for units");
    }
}

export const unoccupiedUnits = async (): Promise<UnoccupiedUnitsResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/apartments/unoccupied`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Error while getting the units");
    }
}