import { Role, UserInfo } from "@/types/shared/userInfo";
import axios, { isAxiosError } from "axios";
import { AuthApiError, LoginPayload, SignUpPayload } from "./types";
export const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL

export const handleLoginWithEmail = async (email: string, password: string): Promise<LoginPayload> => {
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/login`, {
            identifier: email,
            password
        });
        const data: LoginPayload = res.data;
        return data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Login failed");
    }
}

export const handleSignup = async (
    userDetails: UserInfo,
    role: Role.Manager | Role.Tenant
) => {
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/tenant/register`, {
            email: userDetails.email,
            contactNum: userDetails.contactNum,
            password: userDetails.password,
            confirmPassword: userDetails.confirmPassword,
            firstName: userDetails.firstName,
            lastName: userDetails.lastName,
            dob: userDetails.dob,
            gender: userDetails.gender,
            role: role,
        });

        const data: SignUpPayload = res.data;
        return data;
    } catch (error: any) {
        if (isAxiosError(error) && error.response) {
            const apiError = error.response.data as AuthApiError;
            // attach the API message so your catch block can read it
            error.message = apiError.message || "Signup failed";
        }
        throw error; // rethrow original AxiosError so instanceof works
    }
};
