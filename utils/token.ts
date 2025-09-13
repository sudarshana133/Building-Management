import { BACKEND_URL } from "@/api";
import { LoginPayload } from "@/api/auth/types";
import axios from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";

interface JWTPayload {
    sub: string;
    role: string;
    permissions: string[];
    verified: {
        email: boolean;
        phone: boolean;
    };
    email: string;
    status: string;
    iat: number;
    exp: number;
    iss: string;
    aud: string;
}

const isTokenExpired = (token: string, bufferSeconds: number = 60): boolean => {
    try {
        const decoded = jwtDecode<JWTPayload>(token);
        const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds

        // Return true if token is expired or will expire within buffer time
        return currentTime >= (decoded.exp - bufferSeconds);
    } catch (error) {
        console.error('Error decoding token:', error);
        return true; // Consider invalid tokens as expired
    }
};

const refreshAccessToken = async () => {
    try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
            await handleAuthenticationFailure();
            return null;
        }

        if (isTokenExpired(refreshToken)) {
            console.log('Refresh token expired');
            await handleAuthenticationFailure();
            return null;
        }

        const response = await getAccessToken();
        if (response) {
            const data = response.data;
            const { accessToken, refreshToken: newRefreshToken } = data;

            await SecureStore.setItemAsync("accessToken", accessToken);
            if (newRefreshToken) {
                await SecureStore.setItemAsync("refreshToken", newRefreshToken);
            }
            console.log('Token refreshed successfully');
            return accessToken;
        } else {
            await handleAuthenticationFailure();
            return null;
        }
    } catch (error) {
        console.error('Error refreshing token:', error);
        await handleAuthenticationFailure();
        return null;
    }
}

export const getToken = async (): Promise<string | null> => {
    try {
        let accessToken = await SecureStore.getItemAsync("accessToken");
        if (!accessToken) {
            return null;
        }
        if (isTokenExpired(accessToken, 60)) {
            accessToken = await refreshAccessToken();
        }
        return accessToken;
    } catch {
        return null;
    }
}

export const getRefreshToken = async (): Promise<string | null> => {
    try {
        const refreshToken = await SecureStore.getItemAsync("refreshToken");

        return refreshToken;
    } catch {
        return null;
    }
}

export const getTokenPayload = async (): Promise<JWTPayload | null> => {
    try {
        const token = await getToken();
        if (!token) return null;

        return jwtDecode<JWTPayload>(token);
    } catch (error) {
        console.error('Error getting token payload:', error);
        return null;
    }
};

export const handleAuthenticationFailure = async () => {
    try {
        await Promise.all([
            SecureStore.deleteItemAsync("accessToken"),
            SecureStore.deleteItemAsync("refreshToken")
        ]);
        console.log('Authentication failed, redirecting to login');
        router.replace("/(not-authenticated)/login");
    } catch (error) {
        console.error('Error during logout:', error);
        router.replace("/(not-authenticated)/login");
    }
};
export const getAccessToken = async (): Promise<LoginPayload> => {
    try {
        const refreshToken = await getRefreshToken();
        const res = await axios.post(`${BACKEND_URL}/auth/refresh-token`, {
            refreshToken
        });
        const data: LoginPayload = res.data;
        return data;
    } catch {
        throw new Error("Getting new token failed");
    }
}