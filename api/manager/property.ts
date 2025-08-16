import { Property } from "@/types/property";
import { UnitDetail } from "@/types/unitdetail";
import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";


export const addProperty = async (property: Property, unit: UnitDetail) => {
    try {
        const accessToken = await getToken();
        await axios.post(`${BACKEND_URL}/properties/add`, {
            ...property,
            ...unit
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
    } catch (error) {
        console.log(JSON.stringify(error))
    }
}