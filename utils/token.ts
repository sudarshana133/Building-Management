import * as SecureStore from "expo-secure-store";

export const getToken = async (): Promise<string | null> => {
    try {
        const accessToken = await SecureStore.getItemAsync("accessToken");
        return accessToken;
    } catch (error) {
        return null;
    }
}

export const getRefreshToken = async (): Promise<string | null> => {
    try {
        const refreshToken = await SecureStore.getItemAsync("refreshToken");

        return refreshToken;
    } catch (error) {
        return null;
    }
}