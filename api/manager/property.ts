import { Property } from "@/types/property";
import { UnitDetail } from "@/types/unitdetail";
import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { AddPropertyResponse, AddUnitResponse, GetPropertyResponse, SearchMinePropertyResponse } from "./types";


export const addProperty = async (property: Property): Promise<AddPropertyResponse> => {
    try {
        const accessToken = await getToken();
        const res = await axios.post(`${BACKEND_URL}/properties/buildings`, {
            name: property.propertyName,
            address: property.propertyAddress,
            propertyType: property.propertyType,
            residentialType: property.residentialType,
            totalUnits: property.numberOfUnits,
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data: AddPropertyResponse = res.data;
        return data;
    } catch {
        throw new Error("Unexpected error while adding property");
    }
}

export const getProperties = async (): Promise<GetPropertyResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/properties/buildings`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data: GetPropertyResponse = res.data;
        return data;
    } catch {
        throw new Error("Error getting properties")
    }
}

export const addUnitToProperty = async (unit: UnitDetail, propertyId: string): Promise<AddUnitResponse> => {
    try {
        const accessToken = await getToken();
        const res = await axios.post(`${BACKEND_URL}/apartments`, {
            propertyId,
            unitNumber: unit.unitNumber,
            unitType: unit.unitType,
            floor: unit.floor,
            bedrooms: unit.bedrooms,
            bathrooms: unit.bathrooms,
            squareFootage: unit.squareFootage,
            furnished: unit.furnished,
            balcony: unit.balcony,
            rent: unit.rent,
            securityDeposit: unit.securityDeposit,
            maintenanceCharges: unit.maintenanceCharges,
            occupancyStatus: unit.occupancy,
            utilityMeterNumbers: unit.utilityMeterNumber
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data: AddUnitResponse = res.data;
        return data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Unexpected error while adding property");
    }
}

export const searchMineProperties = async (searchTerm: string): Promise<SearchMinePropertyResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/properties/buildings/search?searchText=${searchTerm}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data: SearchMinePropertyResponse = res.data;
        return data;
    } catch {
        throw new Error("Some error occured while searching properties")
    }
}

export const getUnoccupiedProperties = async () => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/properties/unoccupied`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(res.data);
        const data = res.data;
        return data;
    } catch {
        throw new Error("Some error occured while getting unoccupied properties")
    }
}