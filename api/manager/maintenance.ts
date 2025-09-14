import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";

export const getOpenRequestCount = async (): Promise<number> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required")
        }
        const res = await axios.get(`${BACKEND_URL}/maintenance/requests/status/OPEN`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data.data.length;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting open request count")
    }
}