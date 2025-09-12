export interface AddTenantType {
    tenant: string;
    unit: string;
    leaseStartDate: Date;
    leaseEndDate: Date;
    paymentFrequency: number;
    rentAmount: number;
    securityDeposit: number;
}