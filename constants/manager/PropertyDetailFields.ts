import { PropertyFieldType } from "@/types/property";

export const propertyDetailFields = [
    {
        name: "propertyName",
        label: "Property Name",
        type: "text"
    },
    {
        name: "propertyManagerName",
        label: "Property Manager Name",
        type: "text"
    },
    {
        name: "propertyAddress",
        label: "Property Address",
        type: "text"
    },
    {
        name: "numberOfUnits",
        label: "Number of Units",
        type: "number"
    },
    {
        name: "propertyType",
        label: "Property Type",
        type: PropertyFieldType.Select
    },
    // TODO -> Add a field to put the images url
    // {
    //     name: "residentialType",
    //     label: "Residential Type",
    //     type: PropertyFieldType.Select
    // }
]