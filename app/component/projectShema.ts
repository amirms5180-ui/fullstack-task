import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(3, "Project name must be at least 3 characters"),
  client: z.string().min(1, "Client name is required"),
  startDate: z.string().min(1, "Select a start date"),
  dueDate: z.string().min(1, "Select a due date"),
  price: z.string().min(1, "Enter a price"),
  platform: z.string().min(1, "Please select a platform"),
  description: z.string().optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;