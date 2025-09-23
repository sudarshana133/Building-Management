export interface LoginPayload {
    success: boolean;
    data: LoginPayloadData;
}

export interface LoginPayloadData {
    accessToken: string;
    refreshToken: string;
}
export interface SignUpPayload {
    success: boolean;
    data: SignUpPayloadData;
}

export interface SignUpPayloadData {
    accessToken: string;
    refreshToken: string;
}

export interface AuthApiError {
    success: boolean;
    message: string;
    timestamp?: string;
}

export interface ProfileResponse {
    success: boolean;
    data: ProfileData;
    message: string;
}

export interface ProfileData {
    id: string
    email: string
    phone: string
    firstName: string
    lastName: string
    role: string
    accountStatus: string
    emailVerified: boolean
    phoneVerified: boolean
    profileImageUrl: string | null;
    dateOfBirth: string
    createdAt: string
    lastLogin: string
    fullName: string
    verificationComplete: boolean
    gender: string;
}

export interface UpdateProfileRequest {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    gender: string;
    profileImageUrl?: string;
    dateOfBirth: string;
}