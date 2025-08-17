export interface AddTenantType {
    tenant: string;
    property: string;
    unit: string;
    leaseId: string;
    leaseStartDate: Date;
    leaseEndDate: Date;
    paymentFrequency: number;
    rentAmount: number;
    securityDeposit: number;
}