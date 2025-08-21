import { Gender } from "@/types/shared/userInfo";

export const mapApiGenderToEnum = (apiGender: string): Gender => {
    const genderMap: Record<string, Gender> = {
        'female': Gender.Female,
        'male': Gender.Male,
        'other': Gender.Other
    };
    return genderMap[apiGender.toLowerCase()] || Gender.Other;
};