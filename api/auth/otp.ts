import { OTPValidationResult } from "@/types/shared/otp";
import { getToken } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";

// Toggle between demo and real API
export const USE_REAL_API = true;

// Demo function to send OTP
export const sendOTPDemo = async (
    value: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`[Demo] Sending OTP to ${type}: ${value}`);
            resolve({
                success: true,
                message: `OTP sent successfully to your ${type}`,
                data: { otpId: `demo_${type}_${Date.now()}` }
            });
        }, 1500);
    });
};

// Demo function to verify OTP
export const verifyOTPDemo = async (
    otp: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Demo: Accept "123456" as valid OTP
            const isValid = otp === '123456';

            resolve({
                success: isValid,
                message: isValid
                    ? `${type.charAt(0).toUpperCase() + type.slice(1)} verified successfully!`
                    : 'Invalid OTP. Please try again.',
                data: isValid ? { verified: true } : null
            });
        }, 2000);
    });
};

// Real API function to send OTP (pre-signup - no auth required)
export const sendOTPReal = async (
    value: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    try {
        // Use the new pre-signup OTP endpoints
        const endpoint = type === 'phone'
            ? '/auth/otp/send-phone'
            : '/auth/otp/send-email';

        const queryParam = type === 'phone'
            ? `phone=${encodeURIComponent(value)}`
            : `email=${encodeURIComponent(value)}`;

        const res = await axios.post(`${BACKEND_URL}${endpoint}?${queryParam}`);

        return {
            success: true,
            message: res.data.message || `OTP sent successfully to your ${type}`,
            data: res.data
        };
    } catch (error) {
        console.error('sendOTPReal error:', error);
        let message = `Failed to send OTP to your ${type}`;

        if (isAxiosError(error) && error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message,
            data: null
        };
    }
};

// Real API function to verify OTP (pre-signup - no auth required)
export const verifyOTPReal = async (
    identifier: string,
    otp: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    try {
        // Use the new pre-signup OTP endpoints
        const endpoint = type === 'phone'
            ? '/auth/otp/verify-phone'
            : '/auth/otp/verify-email';

        const queryParam = type === 'phone'
            ? `phone=${encodeURIComponent(identifier)}&otp=${encodeURIComponent(otp)}`
            : `email=${encodeURIComponent(identifier)}&otp=${encodeURIComponent(otp)}`;

        const res = await axios.post(`${BACKEND_URL}${endpoint}?${queryParam}`);

        return {
            success: true,
            message: res.data.message || `${type.charAt(0).toUpperCase() + type.slice(1)} verified successfully!`,
            data: { verified: true, ...res.data }
        };
    } catch (error) {
        console.error('verifyOTPReal error:', error);
        let message = 'Invalid OTP. Please try again.';

        if (isAxiosError(error) && error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message,
            data: null
        };
    }
};

// Real API function to resend OTP for existing users (requires auth)
export const resendOTPReal = async (
    value: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    try {
        const token = await getToken();
        const endpoint = type === 'phone'
            ? '/auth/tenant/resend-phone-verification'
            : '/auth/tenant/resend-email-verification';

        const queryParam = type === 'phone'
            ? `phone=${encodeURIComponent(value)}`
            : `email=${encodeURIComponent(value)}`;

        const res = await axios.post(`${BACKEND_URL}${endpoint}?${queryParam}`, null, {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });

        return {
            success: true,
            message: res.data.message || `OTP sent successfully to your ${type}`,
            data: res.data
        };
    } catch (error) {
        console.error('resendOTPReal error:', error);
        let message = `Failed to send OTP to your ${type}`;

        if (isAxiosError(error) && error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message,
            data: null
        };
    }
};

// Unified sendOTP function that switches based on USE_REAL_API toggle
export const sendOTP = async (
    value: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    if (USE_REAL_API) {
        return sendOTPReal(value, type);
    }
    return sendOTPDemo(value, type);
};

// Unified verifyOTP function that switches based on USE_REAL_API toggle
export const verifyOTP = async (
    identifier: string,
    otp: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    if (USE_REAL_API) {
        return verifyOTPReal(identifier, otp, type);
    }
    return verifyOTPDemo(otp, type);
};

// ============================================
// LOGIN VIA OTP FUNCTIONS (Passwordless Login)
// ============================================

export interface LoginOTPResult {
    success: boolean;
    message: string;
    data?: {
        accessToken: string;
        refreshToken: string;
        expiresIn?: number;
    } | null;
}

/**
 * Send OTP for passwordless login.
 * User must already exist.
 *
 * @param identifier Phone number or email
 * @param type "phone" or "email"
 * @param role "TENANT" or "MANAGER"
 */
export const sendLoginOTP = async (
    identifier: string,
    type: 'phone' | 'email',
    role: string
): Promise<OTPValidationResult> => {
    try {
        const params = new URLSearchParams({
            identifier,
            type,
            role
        });

        const res = await axios.post(`${BACKEND_URL}/auth/login/send-otp?${params.toString()}`);

        return {
            success: true,
            message: res.data.message || `OTP sent successfully to your ${type}`,
            data: res.data
        };
    } catch (error) {
        console.error('sendLoginOTP error:', error);
        let message = `Failed to send OTP to your ${type}`;

        if (isAxiosError(error) && error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message,
            data: null
        };
    }
};

/**
 * Verify OTP for passwordless login and get auth tokens.
 *
 * @param identifier Phone number or email
 * @param otp The OTP code
 * @param role "TENANT" or "MANAGER"
 * @param deviceId Optional device ID
 * @param deviceType Optional device type (android, ios, web)
 */
export const verifyLoginOTP = async (
    identifier: string,
    otp: string,
    role: string,
    deviceId?: string,
    deviceType: string = 'android'
): Promise<LoginOTPResult> => {
    try {
        const params = new URLSearchParams({
            identifier,
            otp,
            role,
            deviceType
        });

        if (deviceId) {
            params.append('deviceId', deviceId);
        }

        const res = await axios.post(`${BACKEND_URL}/auth/login/verify-otp?${params.toString()}`);

        return {
            success: true,
            message: res.data.message || 'Login successful',
            data: res.data.data
        };
    } catch (error) {
        console.error('verifyLoginOTP error:', error);
        let message = 'Invalid OTP. Please try again.';

        if (isAxiosError(error) && error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message,
            data: null
        };
    }
};
