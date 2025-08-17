import { FieldType } from "@/types/shared/userInfo";

const searchTenants = async (searchTerm: string) => {
  try {
    // Mock API call - replace with your actual API
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockResults = [
      `${searchTerm} Estates`,
      `${searchTerm} Complex`,
      "Silver Birch Villa",
      "Oak Ridge Apartment",
    ].filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));
    return mockResults;
  } catch (error) {
    return [];
  }
};
const searchProperties = async (searchTerm: string) => {
  try {
    // Mock API call - replace with your actual API
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockResults = [
      `${searchTerm} Estates`,
      `${searchTerm} Complex`,
      "Silver Birch Villa",
      "Oak Ridge Apartment",
    ].filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));
    return mockResults;
  } catch (error) {
    return [];
  }
};
const searUnits = async (searchTerm: string) => {
  try {
    // Mock API call - replace with your actual API
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockResults = [
      `${searchTerm} Estates`,
      `${searchTerm} Complex`,
      "Silver Birch Villa",
      "Oak Ridge Apartment",
    ].filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));
    return mockResults;
  } catch (error) {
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
    searchFunc: searUnits,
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
