import { UnitDetailFieldType } from "@/types/unitdetail";

export const unitDetailFields = [
    {
        name: "unitNumber",
        label: "Unit Number",
        type: UnitDetailFieldType.Text
    },
    {
        name: "unitType",
        label: "Unit Type",
        type: UnitDetailFieldType.Text
    },
    {
        name: "floor",
        label: "Floor",
        type: UnitDetailFieldType.Number
    },
    {
        name: "squareFootage",
        label: "Square Footage",
        type: UnitDetailFieldType.Number
    },
    {
        name: "bedrooms",
        label: "Bedrooms",
        type: UnitDetailFieldType.Number
    },
    {
        name: "bathrooms",
        label: "Bathrooms",
        type: UnitDetailFieldType.Number
    },
    {
        name: "balcony",
        label: "Balcony",
        type: UnitDetailFieldType.Radio
    },
    {
        name: "furnished",
        label: "Furnished",
        type: UnitDetailFieldType.Radio
    },
    {
        name: "occupancy",
        label: "Occupancy",
        type: UnitDetailFieldType.Radio
    },
    {
        name: "baseRent",
        label: "Base Rent",
        type: UnitDetailFieldType.Number
    },
    {
        name: "baseSecurityDeposit",
        label: "Base Security Deposit",
        type: UnitDetailFieldType.Number
    },
    {
        name: "maintenanceCharges",
        label: "Maintenance Charges",
        type: UnitDetailFieldType.Number
    },
    {
        name: "utilityMeterNumber",
        label: "Utility Meter Number",
        type: UnitDetailFieldType.Number
    }
    // TODO -> field for upload document
]