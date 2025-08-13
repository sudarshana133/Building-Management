import { FieldType } from "@/types/shared/userInfo";

export const passwordUpdateFields = [
  {
    name: "oldPassword",
    label: "Old Password",
    type: FieldType.Text,
  },
  {
    name: "newPassword",
    label: "New Password",
    type: FieldType.Text,
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: FieldType.Text,
  },
];
