import { BACKEND_URL } from "@/api";
import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { UploadImageResponse } from "./types";

export const uploadImage = async (data: FormData): Promise<UploadImageResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }

        const res = await axios.post(`${BACKEND_URL}/files/upload`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        });
        return res.data;
    } catch (error) {
        console.log(JSON.stringify(error));
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to upload image");
    }
};

export const deleteImage = async (file_url: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.delete(`${BACKEND_URL}/files/delete?fileUrl=${file_url}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to delete image");
    }
}

const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
    let binary = '';
    let bytes = new Uint8Array(buffer);
    let len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
};

export const readImage = async (file_url: string): Promise<string> => {
    try {
        const token = await getToken();
        if (!token) throw new Error("Authentication required");

        const res = await axios.get(
            `${BACKEND_URL}/files/image?fileUrl=${file_url}`,
            {
                headers: { Authorization: `Bearer ${token}` },
                responseType: "arraybuffer",
            }
        );
        console.log(res.data)
        // Convert binary to base64 string
        return arrayBufferToBase64(res.data);
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Failed to read image");
    }
};