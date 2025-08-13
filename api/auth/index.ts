import { Role, UserInfo } from "@/types/shared/userInfo";
import axios, { isAxiosError } from "axios";
import { AuthApiError, LoginPayload, SignUpPayload } from "./types";
export const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL

export const handleLoginWithEmail = async (email: string, password: string, role: Role): Promise<LoginPayload> => {
    try {
        console.log(role)
        const res = await axios.post(`${BACKEND_URL}/auth/login`, {
            identifier: email,
            password,
            role
        });
        const data: LoginPayload = res.data;
        return data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Login failed");
    }
}

export const handleSignup = async (
    userDetails: Omit<UserInfo, "confirmPassword">,
    role: Role.Manager | Role.Tenant
) => {
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/signup`, {
            ...userDetails,
            role,
        });

        const data: SignUpPayload = res.data;
        return data;
    } catch (error: any) {
        if (isAxiosError(error) && error.response) {
            const apiError = error.response.data as AuthApiError;
            error.message = apiError.message || "Signup failed";
        }
        throw error;
    }
};
