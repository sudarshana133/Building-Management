import { BaseResponse } from "../types";

// Enums
export enum BroadcastPriority {
    INFO = "INFO",
    WARNING = "WARNING",
    URGENT = "URGENT",
}

export enum BroadcastTargetType {
    SINGLE_TENANT = "SINGLE_TENANT",
    MULTIPLE_TENANTS = "MULTIPLE_TENANTS",
    SPECIFIC_PROPERTY = "SPECIFIC_PROPERTY",
    ALL_TENANTS = "ALL_TENANTS",
}

// Request types
export interface CreateBroadcastRequest {
    title: string;
    content: string;
    priority: BroadcastPriority;
    targetType: BroadcastTargetType;
    targetPropertyId?: string;
    targetTenantIds?: string[];
    actionUrl?: string;
    expiresAt: string; // ISO date string
}

// Response types for manager
export interface BroadcastMessage {
    id: string;
    title: string;
    content: string;
    priority: string;
    targetType: string;
    targetPropertyId: string | null;
    targetPropertyName: string | null;
    actionUrl: string | null;
    expiresAt: string;
    isActive: boolean;
    isExpired: boolean;
    createdAt: string;
    updatedAt: string;
    managerId: string;
    managerName: string;
    totalRecipients: number;
    readCount: number;
    dismissedCount: number;
}

export interface GetBroadcastMessagesResponse extends BaseResponse {
    data: BroadcastMessage[];
}

export interface GetBroadcastMessageResponse extends BaseResponse {
    data: BroadcastMessage;
}

export interface CreateBroadcastResponse extends BaseResponse {
    data: BroadcastMessage;
}

// Response types for tenant
export interface TenantBroadcastMessage {
    id: string;
    messageId: string;
    title: string;
    content: string;
    priority: string;
    actionUrl: string | null;
    expiresAt: string;
    createdAt: string;
    managerId: string;
    managerName: string;
    managerPhoto: string | null;
    isRead: boolean;
    readAt: string | null;
    isDismissed: boolean;
    dismissedAt: string | null;
}

export interface GetTenantBroadcastMessagesResponse extends BaseResponse {
    data: TenantBroadcastMessage[];
}

export interface GetTenantBroadcastMessageResponse extends BaseResponse {
    data: TenantBroadcastMessage;
}

export interface GetUnreadCountResponse extends BaseResponse {
    data: number;
}
