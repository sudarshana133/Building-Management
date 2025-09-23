import { Gender, UserInfo } from "@/types/shared/userInfo";

import { create } from "zustand";

interface UserInfoState {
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
    profileImageUrl: null
};

export const useUserFormStore = create<UserInfoState>((set) => ({
    userDetails: initialState,
    setUserDetails: (details) =>
        set((state) => ({ userDetails: { ...state.userDetails, ...details } })),
    reset: () => set({ userDetails: initialState }),
}));

