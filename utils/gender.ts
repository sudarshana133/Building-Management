import { Gender } from "@/types/shared/userInfo";

export const mapApiGenderToEnum = (apiGender: string): Gender => {
    const genderMap: Record<string, Gender> = {
        'female': Gender.Female,
        'male': Gender.Male,
        'other': Gender.Other
    };
    return genderMap[apiGender.toLowerCase()] || Gender.Other;
};

export const mapGenderEnumtoString = (gender: Gender): string => {
    const genderMap: Record<Gender, string> = {
        [Gender.Female]: 'female',
        [Gender.Male]: 'male',
        [Gender.Other]: 'other'
    };
    return genderMap[gender];
};