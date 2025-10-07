import { Property, PropertyType } from "@/types/property";
import { create } from "zustand";

interface PropertyDetailState {
    property: Property;
    setProperty: (details: Partial<Property>) => void;
    reset: () => void;
}

const initialState: Property = {
    propertyName: "",
    propertyManagerName: "",
    propertyAddress: "",
    propertyType: PropertyType.Residential,
    numberOfUnits: 0,
    propertyImages: []
};

export const usePropertyDetailStore = create<PropertyDetailState>((set) => ({
    property: initialState,
    setProperty: (details) =>
        set((state) => ({ property: { ...state.property, ...details } })),
    reset: () => set({ property: initialState }),
}));

