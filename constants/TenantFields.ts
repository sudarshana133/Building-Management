import { TenantFieldType } from "@/types/tenant";

export const tenantFields = [
    {
        name: "firstName",
        label: "First Name",
        type: TenantFieldType.Text
    },
    {
        name: "lastName",
        label: "Last Name",
        type: TenantFieldType.Text
    },
    {
        name: "dob",
        label: "Date of Birth",
        type: TenantFieldType.Date
    },
    {
        name: "gender",
        label: "Gender",
        type: TenantFieldType.Radio
    },
    {
        name: "contactNum",
        label: "Contact Number",
        type: TenantFieldType.Text
    },
    {
        name: "email",
        label: "Email Address",
        type: TenantFieldType.Text
    },
    {
        name: "password",
        label: "Password",
        type: TenantFieldType.Text
    },
    {
        name: "confirmPassword",
        label: "Confirm Password",
        type: TenantFieldType.Text
    }
] 