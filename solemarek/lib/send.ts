import { Resend } from "resend";

const TO = "contact@solemarek.fr";
// [LOCK — adresse d'expédition sur domaine vérifié Resend (ex. formulaire@solemarek.fr). Do NOT invent a verified domain.]
const FROM = "Solémarek <formulaire@solemarek.fr>";

type Attachment = { filename: string; content: Buffer };

export async function sendMail(subject: string, text: string, attachments: Attachment[] = []): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[send] RESEND_API_KEY absent — demande loggée, non envoyée:\n" + text);
    return;
  }
  const resend = new Resend(key);
  await resend.emails.send({ from: FROM, to: TO, subject, text, attachments });
}

export async function collectPhotos(fd: FormData, field: string, maxBytes: number, types: string[], max: number): Promise<Attachment[]> {
  const out: Attachment[] = [];
  for (const entry of fd.getAll(field)) {
    if (!(entry instanceof File) || entry.size === 0) continue;
    if (entry.size > maxBytes || !types.includes(entry.type)) continue;
    out.push({ filename: entry.name, content: Buffer.from(await entry.arrayBuffer()) });
    if (out.length >= max) break;
  }
  return out;
}
