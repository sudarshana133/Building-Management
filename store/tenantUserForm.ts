import { Gender, TenantUserInfo } from "@/types/tenant";
import { create } from "zustand";

interface TenantUserFormState {
    userDetails: TenantUserInfo;
    setUserDetails: (details: Partial<TenantUserInfo>) => void;
    reset: () => void;
}

const initialState: TenantUserInfo = {
    firstName: "",
    lastName: "",
    email: "",
    contactNum: "",
    password: "",
    confirmPassword: "",
    gender: Gender.Male,
    dob: undefined,
};

export const useTenantUserFormStore = create<TenantUserFormState>((set) => ({
    userDetails: initialState,
    setUserDetails: (details) =>
        set((state) => ({ userDetails: { ...state.userDetails, ...details } })),
    reset: () => set({ userDetails: initialState }),
}));

