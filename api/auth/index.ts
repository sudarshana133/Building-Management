import { Role, UserInfo } from "@/types/shared/userInfo";
import { dateFormat } from "@/utils/date-format";
import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { AuthApiError, LoginPayload, ProfileResponse, SignUpPayload, UpdateProfileRequest } from "./types";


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
    const dob = userDetails.dob;
    const formatedDob = dateFormat(dob);
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/signup`, {
            ...userDetails,
            dob: formatedDob,
            role,
        });

        const data: SignUpPayload = res.data;
        return data;
    } catch (error: any) {
        console.log(JSON.stringify(error))
        if (isAxiosError(error) && error.response) {
            const apiError = error.response.data as AuthApiError;
            error.message = apiError.message || "Signup failed";
        }
        throw error;
    }
};

export const getProfile = async (): Promise<ProfileResponse["data"] | null> => {
    try {
        const accessToken = await getToken();
        if (!accessToken) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/auth/profile`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })
        const data: ProfileResponse = res.data;
        return data.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        return null;
    }
}

export const updateProfile = async (data: UpdateProfileRequest) => {
    try {
        const accessToken = await getToken();
        if (!accessToken) {
            throw new Error("Authentication required");
        }
        await axios.put(`${BACKEND_URL}/auth/update-contact`, data, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
    } catch (error) {
        console.log(JSON.stringify(error))
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Updating profile failed")
    }
}