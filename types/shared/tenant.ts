export interface AddTenantType {
    tenant: string;
    unit: string;
    leaseStartDate: Date;
    leaseEndDate: Date;
    rentAmount: number;
    securityDeposit: number;
}