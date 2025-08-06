export interface ManagerUserInfo {
    firstName: string;
    lastName: string;
    dob?: Date;
    gender?: Gender;
    contactNum: string;
    email: string;
    password: string;
    confirmPassword: string;
};

export enum ManagerFieldType {
    Text = "text",
    Date = "date",
    Radio = "radio"
}

export enum Gender {
    Male = "male",
    Female = "female",
    Others = "others"
}
