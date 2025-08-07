import axios from "axios";
export const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL

export const handleLoginWithEmail = async (email: string, password: string) => {
    try {
        const res = await axios.post(`${BACKEND_URL}/auth/login`, {
            identifier: email,
            password
        });
        console.log(res);
        return res;
    } catch (error) {
        console.log(JSON.stringify(error));
    }
}