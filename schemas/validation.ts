import * as z from "zod";

export const User = z.object({
    email: z.email("Email address is incorrect"),
    password: z.string().min(1, "Password is required")
})

export const TenantPersonlInfo = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    dob: z.date().optional(),
    gender: z.enum(["male", "female", "others"]).optional(),
    contactNum: z.string().length(10, "Contact number must be 10 digits"),
    email: z.email(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string()
}).superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
        ctx.addIssue({
            code: "custom",
            message: "The passwords did not match",
            path: ["confirmPassword"]
        })
    }
})

export const ManagerPersonalInfo = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    dob: z.date().optional(),
    gender: z.enum(["male", "female", "others"]).optional(),
    contactNum: z.string().length(10, "Contact number must be 10 digits"),
    email: z.email(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string()
}).superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
        ctx.addIssue({
            code: "custom",
            message: "The passwords did not match",
            path: ["confirmPassword"]
        })
    }
})

