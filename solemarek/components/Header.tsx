import Link from "next/link";
import { site } from "@/content/site";
import { btnPrimary, container } from "./ui";

// The conversion pair (phone + booking) is present before any scroll.
// No hamburger on mobile: nothing in the nav outranks those two elements.
export default function Header() {
  return (
    <header className="border-b border-ink-100 bg-paper-0">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link href="/" className="flex items-center gap-2" aria-label="Solémarek — accueil">
          <img src="/logo-canard.svg" alt="" width={32} height={32} />
          <span className="font-display text-h3 text-ink-900">Solémarek.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-small font-medium text-ink-700 lg:flex" aria-label="Navigation principale">
          <Link href="/#tarifs" className="hover:text-ink-900">Tarifs</Link>
          <Link href="/#avis" className="hover:text-ink-900">Avis</Link>
          <Link href="/installation-chauffage" className="hover:text-ink-900">Installation &amp; chauffage</Link>
          <Link href="/#faq" className="hover:text-ink-900">FAQ</Link>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.phone.href}
            aria-label={site.phone.ariaLabel}
            data-track="tel_tap"
            data-track-prop="header"
            className="hidden font-semibold text-ink-900 sm:block"
          >
            {site.phone.display}
          </a>
          <a href={site.booking.depannage} data-track="booking_click" data-track-prop="header" className={`${btnPrimary} !min-h-[44px] !px-4 !py-2 text-small`}>
            Réserver →
          </a>
        </div>
      </div>
    </header>
  );
}
