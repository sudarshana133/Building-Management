import { FieldType } from "@/types/shared/userInfo";

export const fields = [
    {
        name: "firstName",
        label: "First Name",
        type: FieldType.Text
    },
    {
        name: "lastName",
        label: "Last Name",
        type: FieldType.Text
    },
    {
        name: "dob",
        label: "Date of Birth",
        type: FieldType.Date
    },
    {
        name: "gender",
        label: "Gender",
        type: FieldType.Radio
    },
    {
        name: "contactNum",
        label: "Contact Number",
        type: FieldType.Text,
        isOTPValidationRequired: true
    },
    {
        name: "email",
        label: "Email Address",
        type: FieldType.Text,
        isOTPValidationRequired: true
    },
    {
        name: "password",
        label: "Password",
        type: FieldType.Text
    },
    {
        name: "confirmPassword",
        label: "Confirm Password",
        type: FieldType.Text
    }
] 