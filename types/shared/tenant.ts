import { LeaseSigningStatus } from "@/api/docusign/types";

export interface AddTenantType {
    tenant: string;
    unit: string;
    leaseStartDate: Date;
    leaseEndDate: Date;
    rentAmount: number;
    securityDeposit: number;
}

export type EditTenantType = Omit<AddTenantType, "tenant" | "unit"> & {
    leaseConnectionId: string;
    leaseSigningStatus?: LeaseSigningStatus | null;
    leaseDocumentUrl?: string | null;
};