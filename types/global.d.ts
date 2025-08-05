enum Gender {
    Male = "male",
    Female = "female"
}
interface TenantUserInfo {
    firstName: string;
    lastName: string;
    dob?: Date;
    gender?: Gender;
    contactNum: string;
    email: string;
    password: string;
    confirmPassword: string;
}

