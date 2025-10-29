import { PaymentFilterType } from "@/types/payment";
import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL, PAYMENT_BACKEND_URL } from "..";
import { CreateACHPaymentIntentPayload, CreatePaymentIntentPayload, GetAllPaymentsResponse, GetAllTransactionsResponse, GetLeasePaymentScheduleResponse, GetPaymentRentSummaryResponse, GetPaymentSummaryResponse, GetPublishableKeyResponse } from "./payment-types";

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
        const { leaseId, tenantId, tenantEmail, tenantName, tenantPhone, connectionId, savePaymentMethod, description, paymentId } = payload;
        const res = await axios.post(`${PAYMENT_BACKEND_URL}/payments/create-card-intent`, {
            leaseId,
            tenantId,
            tenantName,
            tenantEmail,
            tenantPhone,
            description,
            connectionId,
            savePaymentMethod,
            paymentTransactionId: paymentId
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
            paymentMethodTypes: ["us_bank_account"],
            paymentTransactionId: payload.paymentId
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

export const getAllPayments = async (paymentFilterType: PaymentFilterType): Promise<GetAllPaymentsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }

        // Fix the endpoint construction
        const endpoint = paymentFilterType === 'all'
            ? '/payments'
            : `/payments/${paymentFilterType}`;

        const res = await axios.get(`${BACKEND_URL}${endpoint}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occurred while fetching payments");
    }
}

export const getAllTransactions = async (connectionId: string): Promise<GetAllTransactionsResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }

        const res = await axios.get(`${BACKEND_URL}/payments/lease/${connectionId}/history`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return res.data;
    } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occurred while fetching payments");
    }
}

export const getLeasePaymentSchedule = async (
    leaseId: string,
    limit: number = 3,
    startMonth?: string,
    endMonth?: string
): Promise<GetLeasePaymentScheduleResponse> => {
    try {
        const token = await getToken();
        if (!token) throw new Error("Authentication required");

        const params = new URLSearchParams();
        params.append('limit', limit.toString());
        if (startMonth) params.append('startMonth', startMonth);
        if (endMonth) params.append('endMonth', endMonth);

        const res = await axios.get(
            `${BACKEND_URL}/leases/${leaseId}/payment-schedule?${params.toString()}`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data;
    } catch (err) {
        console.log(JSON.stringify(err))
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error(
            "Some error occurred while fetching lease payment schedule"
        );
    }
};

export const getPaymentRentSummary = async (): Promise<GetPaymentRentSummaryResponse> => {
    try {
        const token = await getToken();
        if (!token) throw new Error("Authentication required");

        const res = await axios.get(
            `${BACKEND_URL}/tenants/urgent-payment`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data;
    } catch (err) {
        console.log(JSON.stringify(err))
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error(
            "Some error occurred while fetching lease payment schedule"
        );
    }
}

export const getPaymentSummary = async (leaseId: string): Promise<GetPaymentSummaryResponse> => {
    try {
        const token = await getToken();
        if (!token) throw new Error("Authentication required");

        const res = await axios.get(
            `${BACKEND_URL}/leases/${leaseId}/payment-summary`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data;
    } catch (err) {
        console.log(JSON.stringify(err))
        if (isAxiosError(err) && err.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error(
            "Some error occurred while fetching lease payment schedule"
        );
    }
}