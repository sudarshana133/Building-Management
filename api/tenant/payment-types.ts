import { BaseResponse } from "../types";

export interface GetPublishableKeyResponse {
    publishableKey: string;
}

export type CreatePaymentIntentPayload = {
    currency?: string;
    leaseId: string;
    tenantId: string;
    tenantName?: string;
    tenantEmail?: string;
    tenantPhone?: string;
    description?: string;
    connectionId?: string;
    savePaymentMethod?: boolean;
    paymentId: string;
};


export type CreateACHPaymentIntentPayload = {
    currency?: string;
    leaseId: string;
    tenantId: string;
    tenantName?: string;
    tenantEmail?: string;
    tenantPhone?: string;
    description?: string;
    connectionId?: string;
    savePaymentMethod?: boolean;
    receiptEmail?: string;
    paymentId: string;
};

export interface GetAllPaymentsResponse extends BaseResponse {
    data: PaymentData[];
}

export interface PaymentData {
    amount: number;
    amountFormatted: string;
    connectionId: string;
    createdAt: string;
    currency: string;
    description: string;
    dueDate: string;
    failureReason: string | null;
    id: string;
    leaseId: string;
    overdue: boolean;
    paymentDate: string | null;
    paymentMethod: string | null;
    propertyImage: string | null;
    propertyName: string;
    receiptEmail: string | null;
    receiptUrl: string | null;
    status: string;
    statusLabel: string;
    stripePaymentIntentId: string | null;
    stripePaymentMethodId: string | null;
    tenantId: string;
    unitNumber: string;
    updatedAt: string;
}


export interface PaymentScheduleItem {
    month: string;
    dueDate: string;
    rentAmount: number;
    lateCharges: number;
    totalAmount: number;
    status: string;
    paymentTransactionId: string;
}

export interface LeasePaymentScheduleData {
    leaseId: string;
    propertyName: string;
    tenantName: string;
    schedule: PaymentScheduleItem[];
    totalMonths: number;
    currentPage: number;
    itemsReturned: number;
}

export interface GetLeasePaymentScheduleResponse extends BaseResponse {
    data: LeasePaymentScheduleData;
}

export interface GetAllTransactionsResponse extends BaseResponse {
    data: TransactionData[];
}

export interface TransactionData {
    amount: number;
    amountFormatted: string;
    connectionId: string;
    createdAt: string;
    currency: string;
    description: string;
    dueDate: string;
    failureReason: string | null;
    id: string;
    leaseId: string;
    overdue: boolean;
    paymentDate: string | null;
    paymentMethod: string | null;
    propertyImage: string | null;
    propertyName: string;
    receiptEmail: string | null;
    receiptUrl: string | null;
    status: string;
    statusLabel: string;
    stripePaymentIntentId: string | null;
    stripePaymentMethodId: string | null;
    tenantId: string;
    unitNumber: string;
    updatedAt: string;
}

export interface GetPaymentRentSummaryResponse extends BaseResponse {
    data: PaymentRentSummaryData | null;
}

export interface PaymentRentSummaryData {
    connectionId: string;
    dueDate: string;
    lateCharges: number;
    leaseId: string;
    month: string;
    paymentTransactionId: string;
    propertyName: string;
    rentAmount: number;
    status: string;
    totalAmount: number;
    unitDescription: string;
}
export interface GetPaymentSummaryResponse extends BaseResponse {
    data: PaymentSummaryData;
}

export interface PaymentSummaryData {
    leaseId: string;
    formattedLeaseId: string;
    propertyName: string;
    tenantName: string;
    monthlyRent: number;
    totalPending: number;
    nextDueDate: string;
    upcomingPaymentsCount: number;
    overduePaymentsCount: number;
    leaseStartDate: string;
    leaseEndDate: string;
    totalMonths: number;
    unitId: string;
    unitNumber: string;
    overdueAmount: number;
}