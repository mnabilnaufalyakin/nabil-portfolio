import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .max(100, "Nama / Name max. 100 karakter / characters")
    .min(2, "Nama / Name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .max(254, "Email max. 254 karakter / characters")
    .email("Masukkan alamat email yang valid / Enter a valid email"),
  message: z
    .string()
    .trim()
    .max(2000, "Pesan / Message max. 2000 karakter / characters")
    .min(10, "Pesan / Message must be at least 10 characters"),
  website: z.string().max(200, "Situs / Website max. 200 karakter / characters").default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
