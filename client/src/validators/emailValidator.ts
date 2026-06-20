import { z } from "zod";
export const generateEmailSchema = z.object({
  purpose: z.string().trim().min(1, "Purpose is required!"),

  tone: z.enum(["Professional", "Formal", "Informal", "Casual"], {
    error: "Invalid tone!",
  }),

  length: z.enum(["Short", "Medium", "Long"], {error: "Invalid length!"}),
});
