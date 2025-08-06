import { ManagerFieldType } from "@/types/manager";

export const managerFields = [
    {
        name: "firstName",
        label: "First Name",
        type: ManagerFieldType.Text
    },
    {
        name: "lastName",
        label: "Last Name",
        type: ManagerFieldType.Text
    },
    {
        name: "dob",
        label: "Date of Birth",
        type: ManagerFieldType.Date
    },
    {
        name: "gender",
        label: "Gender",
        type: ManagerFieldType.Radio
    },
    {
        name: "contactNum",
        label: "Contact Number",
        type: ManagerFieldType.Text
    },
    {
        name: "email",
        label: "Email Address",
        type: ManagerFieldType.Text
    },
    {
        name: "password",
        label: "Password",
        type: ManagerFieldType.Text
    },
    {
        name: "confirmPassword",
        label: "Confirm Password",
        type: ManagerFieldType.Text
    }
] 