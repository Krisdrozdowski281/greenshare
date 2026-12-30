import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(60, "Name is too long."),
  email: z.email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Za-z]/, "Password needs at least one letter.")
    .regex(/[0-9]/, "Password needs at least one number."),
});
