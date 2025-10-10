import { Property } from "@/types/property";
import { UnitDetail } from "@/types/unitdetail";
import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import { AddPropertyResponse, AddUnitResponse, GetPropertyDetailResponse, GetPropertyResponse, GetRecentMaintenanceOfPropertyResponse, GetTenantsOfPropertyResponse, GetUnitsUnderPropertyResponse } from "./types";


export const addProperty = async (property: Property): Promise<AddPropertyResponse> => {
    try {
        const accessToken = await getToken();
        if (!accessToken) {
            throw new Error("Authentication required");
        }
        const res = await axios.post(`${BACKEND_URL}/properties/buildings`, {
            name: property.propertyName,
            address: property.propertyAddress,
            propertyType: property.propertyType,
            residentialType: property.residentialType,
            totalUnits: property.numberOfUnits,
            images: property.propertyImages
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data: AddPropertyResponse = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Unexpected error while adding property");
    }
}

export const getProperties = async (): Promise<GetPropertyResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/properties/buildings`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data: GetPropertyResponse = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Error getting properties")
    }
}

export const addUnitToProperty = async (unit: UnitDetail, propertyId: string): Promise<AddUnitResponse> => {
    try {
        const accessToken = await getToken();
        if (!accessToken) {
            throw new Error("Authentication required");
        }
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
            baseRent: unit.baseRent,
            baseSecurityDeposit: unit.baseSecurityDeposit,
            maintenanceCharges: unit.maintenanceCharges,
            occupancyStatus: unit.occupancy,
            utilityMeterNumbers: unit.utilityMeterNumber,
            images: unit.unitImages
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data: AddUnitResponse = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Unexpected error while adding property");
    }
}

export const getUnoccupiedProperties = async () => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/properties/unoccupied`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting unoccupied properties")
    }
}

export const getPropertyDetail = async (propertyId: string): Promise<GetPropertyDetailResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/properties/buildings/${propertyId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting property detail")
    }
}

export const getUnitsUnderProperty = async (propertyId: string): Promise<GetUnitsUnderPropertyResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/apartments/property/${propertyId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const data = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting units under property")
    }
}

export const deleteProperty = async (propertyId: string) => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.delete(`${BACKEND_URL}/properties/buildings/${propertyId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while deleting the property");
    }
}

export const editProperty = async (property: Property, propertyId: string): Promise<AddPropertyResponse> => {
    try {
        const accessToken = await getToken();
        if (!accessToken) {
            throw new Error("Authentication required");
        }
        const res = await axios.put(`${BACKEND_URL}/properties/buildings/${propertyId}`, {
            name: property.propertyName,
            address: property.propertyAddress,
            propertyType: property.propertyType,
            residentialType: property.residentialType,
            totalUnits: property.numberOfUnits,
            images: property.propertyImages
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data: AddPropertyResponse = res.data;
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Unexpected error while editing property");
    }
}

export const getTenantsOfProperty = async (propertyId: string): Promise<GetTenantsOfPropertyResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/properties/buildings/${propertyId}/tenants`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting tenants of property");
    }
}

export const getRecentMaintenceOfProperty = async (propertyId: string): Promise<GetRecentMaintenanceOfPropertyResponse> => {
    try {
        const token = await getToken();
        if (!token) {
            throw new Error("Authentication required");
        }
        const res = await axios.get(`${BACKEND_URL}/properties/buildings/${propertyId}/maintenance/recent`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            await handleAuthenticationFailure();
        }
        throw new Error("Some error occured while getting maintenance of property");
    }

}