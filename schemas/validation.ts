import { Gender } from "@/types/shared/userInfo";
import * as z from "zod";

export const User = z.object({
  email: z.email("Email address is incorrect"),
  password: z.string().min(1, "Password is required")
})

const BaseUserInfo = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dob: z.date(),
  gender: z.nativeEnum(Gender, { error: "Gender is required" }),
  contactNum: z.string().length(10, "Contact number must be 10 digits"),
  email: z.string().email("Invalid email format"),
});

export const UserSignupInfo = BaseUserInfo.extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string()
}).superRefine(({ password, confirmPassword }, ctx) => {
  if (password !== confirmPassword) {
    ctx.addIssue({
      code: "custom",
      message: "The passwords did not match",
      path: ["confirmPassword"]
    });
  }
});

export const UserContactInfo = BaseUserInfo;

export const UserPersonalInfo = UserSignupInfo;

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
  occupancy: z.enum(["occupied", "under-maintenance","vacant"]),
  rent: z.number(),
  securityDeposit: z.number(),
  maintenanceCharges: z.number(),
  utilityMeterNumber: z.number()
})

export const PasswordUpdateInfo = z.object({
  oldPassword: z.string().min(1, "Old password is required"),
  newPassword: z.string().min(1, "New password is required"),
  confirmPassword: z.string().min(1, "Confirm password is required")
}).superRefine(({ newPassword, confirmPassword }, ctx) => {
  if (newPassword !== confirmPassword) {
    ctx.addIssue({
      code: "custom",
      message: "Passwords do not match",
      path: ["confirmPassword"]
    })
  }
})

export const AddTenantFormInfo = z.object({
  tenant: z.string().min(1, "Please select a tenant"),
  property: z.string().min(1, "Please select a property"),
  unit: z.string().min(1, "Please select a unit"),
  leaseId: z.string().min(1, "Lease ID is required"),
  leaseStartDate: z.date(),
  leaseEndDate: z.date(),
  paymentFrequency: z.number().min(1, "Payment frequency must be greater than 0"),
  rentAmount: z.number().gt(1, "Rent amount must be greater than 0"),
  securityDeposit: z.number().gt(0, "Security deposit must be greater than 0")
}).superRefine(({ leaseStartDate, leaseEndDate }, ctx) => {
  if (leaseStartDate >= leaseEndDate) {
    ctx.addIssue({
      code: "custom",
      message: "Lease start date must be before lease end date",
      path: ["leaseEndDate"]
    });
  }
});
