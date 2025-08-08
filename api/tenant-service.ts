import { TenantLogin } from "@/types/tenant";
import axios from "axios";
export const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL

export const handleLoginWithEmail = async (email: string, password: string): Promise<TenantLogin> => {
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/login`, {
            identifier: email,
            password
        });
        const data: TenantLogin = res.data;
        return data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Login failed");
    }
}