import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";

export const getPublishableKey = async () => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/stripe/publishable-key`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting publishable key")
    }
}

export const createPaymentIntent = async (amount: number, id: string, shouldSavePaymentMethod: boolean) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.post(`${BACKEND_URL}/payments/create-intent`, {
            paymentMethodId: id,
            amount: amount * 100,
            currency: "USD",
            savePaymentMethodM: shouldSavePaymentMethod
        },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        const data = res.data;
        return data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while creating payment intent");
    }
}

export const getACHPaymentIntent = async () => {

}