"use server";

import { redirect } from "next/navigation";
import { depannageSchema, chauffageSchema, MAX_PHOTOS, MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/validation";
import { sendMail, collectPhotos } from "@/lib/send";
import { formErrors } from "@/content/shared";

export type ActionState = { ok: boolean; errors?: Record<string, string> };

const MIN_FILL_MS = 3000;

function isBot(fd: FormData): boolean {
  const honey = String(fd.get("_honey") ?? "");
  const t = Number(fd.get("_t") ?? 0);
  return honey !== "" || !Number.isFinite(t) || Date.now() - t < MIN_FILL_MS;
}

function zodToErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const map: Record<string, string> = {};
  for (const i of issues) {
    const field = String(i.path[0] ?? "form");
    const key = i.message as keyof typeof formErrors;
    map[field] = formErrors[key] ?? formErrors.genericServer;
  }
  return map;
}

export async function submitDepannage(_prev: ActionState, fd: FormData): Promise<ActionState> {
  // Bots get a silent success — never a hint about what tripped them.
  if (isBot(fd)) redirect("/merci?src=depannage");

  const parsed = depannageSchema.safeParse({
    problem: fd.get("problem"),
    quartier: fd.get("quartier"),
    urgency: fd.get("urgency"),
    phone: fd.get("phone"),
    classification: fd.get("classification") ?? undefined,
  });
  if (!parsed.success) return { ok: false, errors: zodToErrors(parsed.error.issues) };

  const d = parsed.data;
  const photos = await collectPhotos(fd, "photos", MAX_PHOTO_BYTES, PHOTO_TYPES, MAX_PHOTOS);

  try {
    await sendMail(
      `Dépannage — ${d.quartier} — ${d.urgency}`,
      [
        `DEMANDE DE DÉPANNAGE`,
        ``,
        `Souci      : ${d.problem}`,
        `Quartier   : ${d.quartier}`,
        `Urgence    : ${d.urgency}`,
        `Téléphone  : ${d.phone}`,
        d.classification ? `Pré-chiffrage : ${d.classification}` : ``,
        `Photos     : ${photos.length}`,
      ].filter(Boolean).join("\n"),
      photos,
    );
  } catch {
    return { ok: false, errors: { form: formErrors.genericServer } };
  }

  redirect("/merci?src=depannage");
}

export async function submitChauffageDevis(_prev: ActionState, fd: FormData): Promise<ActionState> {
  if (isBot(fd)) redirect("/merci?src=chauffage");

  const parsed = chauffageSchema.safeParse({
    projet: fd.get("projet"),
    description: fd.get("description"),
    commune: fd.get("commune"),
    phone: fd.get("phone"),
  });
  if (!parsed.success) return { ok: false, errors: zodToErrors(parsed.error.issues) };

  const d = parsed.data;
  const photos = await collectPhotos(fd, "photos", MAX_PHOTO_BYTES, PHOTO_TYPES, MAX_PHOTOS);

  try {
    await sendMail(
      `Devis chauffage — ${d.projet} — ${d.commune}`,
      [
        `DEMANDE DE DEVIS`,
        ``,
        `Projet      : ${d.projet}`,
        `Description : ${d.description}`,
        `Commune     : ${d.commune}`,
        `Téléphone   : ${d.phone}`,
        `Photos      : ${photos.length}`,
      ].join("\n"),
      photos,
    );
  } catch {
    return { ok: false, errors: { form: formErrors.genericServer } };
  }

  redirect("/merci?src=chauffage");
}
