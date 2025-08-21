import AsyncStorage from "@react-native-async-storage/async-storage";

export const getToken = async (): Promise<string | null> => {
    try {
        const accessToken = await AsyncStorage.getItem("@accessToken");
        return accessToken;
    } catch (error) {
        return null;
    }
}

export const getRefreshToken = async (): Promise<string | null> => {
    try {
        const refreshToken = await AsyncStorage.getItem("@refreshToken");
        return refreshToken;
    } catch (error) {
        return null;
    }
}