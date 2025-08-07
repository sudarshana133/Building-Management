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

export const PropertyDetailInfo = z.object({
    propertyName: z.string().min(3, "Property name should be of minimum 3 characters"),
    propertyManagerName: z.string().min(3, "Property manager name should be of minimum 3 characters"),
    propertyAddress: z.string().min(3, "Property address should be of minimum 3 characters"),
    numberOfUnits: z.number().min(1, "Number of units should be greater than 0"),
    propertyType: z.enum(["residential", "commercial"])
})

export const UnitDetailInfo = z.object({
    unitNumber: z.string().min(1, "Unit number is required"),
    unitType: z.string(),
    floor: z.number().min(1, "Floor number should be greater than 0"),
    squareFootage: z.number().min(1, "Square footage should be greater than 0"),
    bedrooms: z.number().min(1, "Number of bedrooms should be greater than 0"),
    bathrooms: z.number().min(1, "Number of bathrooms should be greater than 0"),
    balcony: z.enum(["yes", "no"]),
    furnished: z.enum(["furnished", "semi-furnished", "unfurnished"]),
    occupancy: z.enum(["occupied", "under-maintenance"]),
    rent: z.number(),
    securityDeposit: z.number(),
    maintenanceCharges: z.number(),
    utilityMeterNumber: z.number()
})