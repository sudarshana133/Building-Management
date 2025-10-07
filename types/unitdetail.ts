export interface UnitDetail {
    unitNumber: string;
    unitType: string;
    floor: number;
    squareFootage: number;
    bedrooms: number;
    bathrooms: number;
    balcony: Balcony;
    furnished: Furnished;
    occupancy: Occupancy;
    rent: number;
    securityDeposit: number;
    maintenanceCharges: number;
    utilityMeterNumber: number;
    unitImages: string[];
}

export enum Balcony {
    Yes = "YES",
    No = "NO"
}

export enum Furnished {
    Furnished = "FURNISHED",
    SemiFurnished = "SEMI-FURNISHED",
    Unfurnished = "UNFURNISHED"
}

export enum Occupancy {
    Vacant = "VACANT",
    Occupied = "OCCUPIED",
    UnderMaintenance = "UNDER-MAINTENANCE",
}

export enum UnitDetailFieldType {
    Text = "text",
    Number = "number",
    Radio = "radio",
}