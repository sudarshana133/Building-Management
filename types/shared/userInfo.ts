export interface UserInfo {
    firstName: string;
    lastName: string;
    dob: Date;
    gender?: Gender;
    contactNum: string;
    email: string;
    password: string;
    confirmPassword: string;
}
export enum Gender {
    Male = "male",
    Female = "female",
    Others = "others"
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