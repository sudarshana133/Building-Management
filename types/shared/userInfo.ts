export interface UserInfo {
    firstName: string;
    lastName: string;
    dob: Date;
    gender: Gender;
    contactNum: string;
    email: string;
    password: string;
    confirmPassword: string;
    profileImageUrl?: string | null;
}
export enum Gender {
    Male = "male",
    Female = "female",
    Other = "other"
}
export enum FieldType {
    Text = "text",
    Date = "date",
    Radio = "radio",
    Select = "select",
    Number = "number"
}

export enum Role {
    Manager = "MANAGER",
    Tenant = "TENANT"
}