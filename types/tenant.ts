export interface TenantUserInfo {
    firstName: string;
    lastName: string;
    dob?: Date;
    gender?: Gender;
    contactNum: string;
    email: string;
    password: string;
    confirmPassword: string;
};

export enum TenantFieldType {
    Text = "text",
    Date = "date",
    Radio = "radio"
}

export enum Gender {
    Male = "male",
    Female = "female",
    Others = "others"
}
