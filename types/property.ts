export interface Property {
    propertyName: string;
    propertyManagerName: string;
    propertyAddress: string;
    numberOfUnits: number;
    propertyType: PropertyType;
    residentialType?: ResidentialType;
}

export enum PropertyType {
    Residential = "residential",
    Commercial = "commercial"
}

export enum ResidentialType {
    Apartment = "apartment",
    House = "house"
}

export enum PropertyFieldType {
    Text = "text",
    Number = "number",
    Select = "select"
}