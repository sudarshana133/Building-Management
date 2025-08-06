import * as z from "zod";

export const User = z.object({
    email: z.email("Email address is incorrect"),
    password: z.string().min(1, "Password is required")
})

export const TenantPersonlInfo = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    dob: z.date().optional(),
    gender: z.enum(["male", "female"]).optional(),
    phoneNum: z.string(),
    email: z.email(),
    password: z.string(),
    confirmPassword: z.string()
})