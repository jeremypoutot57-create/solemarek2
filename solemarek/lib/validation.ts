import { z } from "zod";

const frPhone = z
  .string()
  .trim()
  .regex(/^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/, "phone");

export const depannageSchema = z.object({
  problem: z.string().trim().min(10, "problemTooShort"),
  quartier: z.string().trim().min(1, "quartierMissing"),
  urgency: z.enum(["sous_2h", "sous_24h", "normal"]),
  phone: frPhone,
  classification: z.string().optional(),
});

export const chauffageSchema = z.object({
  projet: z.enum(["remplacement_chaudiere", "chauffe_eau", "sdb", "autre"]),
  description: z.string().trim().min(10, "problemTooShort"),
  commune: z.string().trim().min(1, "quartierMissing"),
  phone: frPhone,
});

export const MAX_PHOTOS = 3;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
