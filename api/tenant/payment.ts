import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { PAYMENT_BACKEND_URL } from "..";
import { CreateACHPaymentIntentPayload, CreatePaymentIntentPayload, GetPublishableKeyResponse } from "./payment-types";

export const getPublishableKey = async (): Promise<GetPublishableKeyResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${PAYMENT_BACKEND_URL}/payments/stripe/publishable-key`, {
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

export const createPaymentIntent = async (payload: CreatePaymentIntentPayload) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const { leaseId, tenantId, tenantEmail, tenantName, tenantPhone, connectionId, savePaymentMethod, description } = payload;
        const res = await axios.post(`${PAYMENT_BACKEND_URL}/payments/create-card-intent`, {
            leaseId,
            tenantId,
            tenantName,
            tenantEmail,
            tenantPhone,
            description,
            connectionId,
            savePaymentMethod,
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        console.log(JSON.stringify(err));
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while creating payment intent");
    }
}


export const createACHPaymentIntent = async (payload: CreateACHPaymentIntentPayload) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.post(`${PAYMENT_BACKEND_URL}/payments/create-ach-intent`, {
            currency: payload.currency || "usd",
            leaseId: payload.leaseId,
            tenantId: payload.tenantId,
            tenantName: payload.tenantName,
            tenantEmail: payload.tenantEmail,
            tenantPhone: payload.tenantPhone,
            description: payload.description,
            connectionId: payload.connectionId,
            savePaymentMethod: payload.savePaymentMethod,
            receiptEmail: payload.receiptEmail,
            paymentMethodTypes: ["us_bank_account"]
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occurred while creating ACH payment intent");
    }
}