import { searchMineProperties } from "@/api/manager/property";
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
const searchProperties = async (searchTerm: string) => {
  try {
    const result = await searchMineProperties(searchTerm);
    return result.data.map((item) => item.name);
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
    name: "property",
    label: "Property",
    type: FieldType.Select,
    searchFunc: searchProperties,
    placeholder: "Select Property",
    searchPlaceholder: "Search Property",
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
    name: "leaseId",
    label: "Lease Id",
    type: FieldType.Text,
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
    name: "paymentFrequency",
    label: "Payment Frequency",
    type: FieldType.Number,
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
