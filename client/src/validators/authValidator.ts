import { z } from "zod";
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required!")
    .min(3, "Name must contain atleast 3 characters!")
    .max(50, "Name cannot exceed 50 characters!")
    .refine((value) => /^[A-Za-z\s]+$/.test(value), {
      message: "Name can contain only letters and spaces!",
    }),

  email: z
    .email()
    .trim()
    .toLowerCase()
    .min(1, "Email is required!")
    .max(30, "Email cannot exceed 30 characters!"),

  password: z
    .string()
    .trim()
    .min(1, "Password is required!")
    .max(15, "Password cannot exceed 15 characters!"),
});
export const loginSchema = z.object({
  email: z
    .email()
    .trim()
    .toLowerCase()
    .min(1, "Email is required!")
    .max(30, "Email cannot exceed 30 characters!"),

  password: z
    .string()
    .trim()
    .min(1, "Password is required!")
    .max(15, "Password cannot exceed 15 characters!"),
});
