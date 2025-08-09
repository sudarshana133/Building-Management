import { Gender, UserInfo } from "@/types/shared/userInfo";

import { create } from "zustand";

interface ManagerUserInfoState {
    userDetails: UserInfo;
    setUserDetails: (details: Partial<UserInfo>) => void;
    reset: () => void;
}

const initialState: UserInfo = {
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

