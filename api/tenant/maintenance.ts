import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";
import { CreateMaintenanceRequestData, GetApartmentsResponse, GetServiceCategoriesResponse } from "./types";

export const getServiceCategories = async (): Promise<GetServiceCategoriesResponse> => {
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/maintenance/categories`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch {
        throw new Error("Some error occured while getting service categories")
    }
}

export const createMaintenanceRequest = async (data: CreateMaintenanceRequestData) => {
    try {
        const token = await getToken();
        const res = await axios.post(`${BACKEND_URL}/maintenance/requests`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data
        });
        console.log(res.data);
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Some error occured while getting service categories")
    }
}

export const getApartmentsOfTenant = async():Promise<GetApartmentsResponse>=>{
    try {
        const token = await getToken();
        const res = await axios.get(`${BACKEND_URL}/apartments`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        console.log(JSON.stringify(error))
        throw new Error("Some error occured while getting service categories")
    }
}