import AsyncStorage from "@react-native-async-storage/async-storage";

export const getToken = async (): Promise<string | null> => {
    try {
        const accessToken = await AsyncStorage.getItem("@accessToken");
        return accessToken;
    } catch (error) {
        return null;
    }
} 