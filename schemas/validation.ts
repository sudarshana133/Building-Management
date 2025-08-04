import * as z from "zod";

export const User = z.object({
    email: z.email("Email address is incorrect"),
    password: z.string().min(1, "Password is required")
})