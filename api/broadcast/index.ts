import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import {
    CreateBroadcastRequest,
    CreateBroadcastResponse,
    GetBroadcastMessageResponse,
    GetBroadcastMessagesResponse,
    GetTenantBroadcastMessageResponse,
    GetTenantBroadcastMessagesResponse,
    GetUnreadCountResponse,
} from "./types";

// ==================== MANAGER API FUNCTIONS ====================

export const createBroadcast = async (
    data: CreateBroadcastRequest
): Promise<CreateBroadcastResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.post(`${BACKEND_URL}/broadcast/messages`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        if (isAxiosError(error) && error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error("Failed to create broadcast message");
    }
};

export const getManagerBroadcasts = async (): Promise<GetBroadcastMessagesResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/broadcast/messages`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get broadcast messages");
    }
};

export const getBroadcastDetails = async (
    messageId: string
): Promise<GetBroadcastMessageResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/broadcast/messages/${messageId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get broadcast message details");
    }
};

export const expireBroadcast = async (
    messageId: string
): Promise<GetBroadcastMessageResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(
            `${BACKEND_URL}/broadcast/messages/${messageId}/expire`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to expire broadcast message");
    }
};

export const deleteBroadcast = async (messageId: string): Promise<void> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        await axios.delete(`${BACKEND_URL}/broadcast/messages/${messageId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to delete broadcast message");
    }
};

// ==================== TENANT API FUNCTIONS ====================

export const getActiveMessagesForTenant = async (): Promise<GetTenantBroadcastMessagesResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/broadcast/tenant/messages`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get active messages");
    }
};

export const getAllMessagesForTenant = async (): Promise<GetTenantBroadcastMessagesResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/broadcast/tenant/messages/all`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get all messages");
    }
};

export const markMessageAsRead = async (
    recipientId: string
): Promise<GetTenantBroadcastMessageResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(
            `${BACKEND_URL}/broadcast/tenant/messages/${recipientId}/read`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to mark message as read");
    }
};

export const dismissMessage = async (
    recipientId: string
): Promise<GetTenantBroadcastMessageResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(
            `${BACKEND_URL}/broadcast/tenant/messages/${recipientId}/dismiss`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to dismiss message");
    }
};

export const getUnreadCount = async (): Promise<GetUnreadCountResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/broadcast/tenant/messages/unread-count`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to get unread count");
    }
};
