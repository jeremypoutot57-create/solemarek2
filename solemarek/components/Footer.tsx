import Link from "next/link";
import { footer, site } from "@/content/site";
import { container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-900 text-paper-0">
      <div className={`${container} py-12`}>
        <p className="font-display text-h3">Solémarek.</p>
        <p className="mt-3 text-caption text-ink-100">{footer.nap}</p>
        <p className="mt-1 text-caption text-ink-100">{site.hours.display} · {site.email}</p>
        <p className="mt-1 text-caption text-ink-100">{footer.legalLine}</p>
        <nav aria-label="Liens légaux" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-caption">
          {footer.links.map((l) => (
            <Link key={l.href} href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link>
          ))}
          <a href={site.social.facebook} rel="noopener" className="underline-offset-4 hover:underline">Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
