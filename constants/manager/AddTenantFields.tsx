import { searchTenantsFromApi } from "@/api/manager/tenant";
import { searchMineUnits } from "@/api/manager/unit";
import { FieldType } from "@/types/shared/userInfo";

const searchTenants = async (searchTerm: string) => {
  try {
    const result = await searchTenantsFromApi(searchTerm);
    return result.data.map((item) => item.email);
  } catch {
    return [];
  }
};

const searchUnits = async (searchTerm: string) => {
  try {
    const result = await searchMineUnits(searchTerm);
    return result.data.map((item) => item.unitNumber);
  } catch {
    return [];
  }
};

export const addTenantFields = [
  {
    name: "tenant",
    label: "Tenant",
    type: FieldType.Select,
    searchFunc: searchTenants,
    placeholder: "Select Tenant",
    searchPlaceholder: "Search Tenant",
  },
  {
    name: "unit",
    label: "Unit",
    type: FieldType.Select,
    searchFunc: searchUnits,
    placeholder: "Select Unit",
    searchPlaceholder: "Search Unit",
  },
  {
    name: "leaseStartDate",
    label: "Lease Start Date",
    type: FieldType.Date,
  },
  {
    name: "leaseEndDate",
    label: "Lease End Date",
    type: FieldType.Date,
  },
  {
    name: "rentAmount",
    label: "Rent Amount",
    type: FieldType.Number,
  },
  {
    name: "securityDeposit",
    label: "Security Deposit",
    type: FieldType.Number,
  },
];

export const editTenantFields = [
  {
    name: "leaseStartDate",
    label: "Lease Start Date",
    type: FieldType.Date,
  },
  {
    name: "leaseEndDate",
    label: "Lease End Date",
    type: FieldType.Date,
  },
  {
    name: "rentAmount",
    label: "Rent Amount",
    type: FieldType.Number,
  },
  {
    name: "securityDeposit",
    label: "Security Deposit",
    type: FieldType.Number,
  },
];
