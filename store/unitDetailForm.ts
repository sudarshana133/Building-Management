import { Balcony, Furnished, Occupancy, UnitDetail } from "@/types/unitdetail";
import { create } from "zustand";

interface UnitDetailState {
    unit: UnitDetail;
    setUnit: (details: Partial<UnitDetail>) => void;
    reset: () => void;
}

const initialState: UnitDetail = {
    unitNumber: "",
    unitType: "",
    floor: 0,
    squareFootage: 0,
    bedrooms: 0,
    bathrooms: 0,
    balcony: Balcony.Yes,
    furnished: Furnished.Furnished,
    occupancy: Occupancy.Occupied,
    baseRent: 0,
    baseSecurityDeposit: 0,
    maintenanceCharges: 0,
    utilityMeterNumber: 0,
    unitImages: []
};

export const useUnitDetailStore = create<UnitDetailState>((set) => ({
    unit: initialState,
    setUnit: (details) =>
        set((state) => ({ unit: { ...state.unit, ...details } })),
    reset: () => set({ unit: initialState }),
}));

