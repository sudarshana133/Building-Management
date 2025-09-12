import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { GetTenantLeasesResponse } from "./types";

export const getTenantLeases = async (): Promise<GetTenantLeasesResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/tenants/my-properties`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Some error occured while getting tenant properties")
    }
}