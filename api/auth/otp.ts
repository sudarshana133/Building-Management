import { OTPValidationResult } from "@/types/shared/otp";

// Demo function to send OTP
export const sendOTPDemo = async (
    value: string,
    type: 'phone' | 'email'
): Promise<OTPValidationResult> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Sending OTP to ${type}: ${value}`);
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
            // Demo: Accept "123456" as valid OTP, otherwise 90% success rate
            const isValid = otp === '123456' || Math.random() > 0.1;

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
