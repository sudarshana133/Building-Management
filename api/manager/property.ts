import { Property } from "@/types/property";
import { UnitDetail } from "@/types/unitdetail";
import { getToken } from "@/utils/token";
import axios from "axios";
import { BACKEND_URL } from "..";


export const addProperty = async (property: Property, unit: UnitDetail) => {
    try {
        const accessToken = await getToken();
        const res = await axios.post(`${BACKEND_URL}/properties/add`, {
            propertyName: property.propertyName,
            propertyManagerName: property.propertyManagerName,
            propertyAddress: property.propertyAddress,
            propertyType: property.propertyType,
            squareFootage: unit.squareFootage,
            numberOfUnits: property.numberOfUnits,
            unitNumber: unit.unitNumber,
            unitType: unit.unitType,
            floor: unit.floor,
            bedrooms: unit.bedrooms,
            bathrooms: unit.bathrooms,
            furnished: unit.furnished,
            balcony: unit.balcony,
            rent: unit.rent,
            securityDeposit: unit.securityDeposit,
            maintenanceCharges: unit.maintenanceCharges,
            occupancy: unit.occupancy,
            utilityMeterNumber: unit.utilityMeterNumber
        }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        console.log(res.data)
    } catch (error) {
        console.log(JSON.stringify(error))
    }
}