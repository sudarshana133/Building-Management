import { ManagerUserInfo } from "@/types/manager";
import { Gender } from "@/types/tenant";
import { create } from "zustand";

interface ManagerUserInfoState {
    userDetails: ManagerUserInfo;
    setUserDetails: (details: Partial<ManagerUserInfo>) => void;
    reset: () => void;
}

const initialState: ManagerUserInfo = {
    firstName: "",
    lastName: "",
    email: "",
    contactNum: "",
    password: "",
    confirmPassword: "",
    gender: Gender.Male,
    dob: undefined,
};

export const useManagerUserFormStore = create<ManagerUserInfoState>((set) => ({
    userDetails: initialState,
    setUserDetails: (details) =>
        set((state) => ({ userDetails: { ...state.userDetails, ...details } })),
    reset: () => set({ userDetails: initialState }),
}));

