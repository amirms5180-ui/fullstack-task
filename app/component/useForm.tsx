import { z } from "zod";

export const clientSchema = z.object({
  name: z.string().min(3, "..."),
  company: z.string().min(1, "..."),
  platform: z.string().min(1, "..."),
  email: z.string().email("..."),
  phone: z.string().min(1, "..."),
  location: z.string().min(1, "..."),
  comments: z.string().optional(),
});

export type ClientFormData = z.infer<typeof clientSchema>;