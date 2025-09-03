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
}

export enum Balcony {
    Yes = "yes",
    No = "no"
}

export enum Furnished {
    Furnished = "furnished",
    SemiFurnished = "semi-furnished",
    Unfurnished = "unfurnished"
}

export enum Occupancy {
    Occupied = "occupied",
    UnderMaintenance = "under-maintenance",
    Vacant  = "vacant"
}

export enum UnitDetailFieldType {
    Text = "text",
    Number = "number",
    Radio = "radio",
}