import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { SearchMineUnitsResponse } from "./types";

export const searchMineUnits = async(searchTerm:string): Promise<SearchMineUnitsResponse>=>{
    try {
        const token = await getToken();
        const res = await axios.get<SearchMineUnitsResponse>(`${BACKEND_URL}/apartments/search?searchText=${searchTerm}`,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Error searching for units");
    }
}