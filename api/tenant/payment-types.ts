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
};