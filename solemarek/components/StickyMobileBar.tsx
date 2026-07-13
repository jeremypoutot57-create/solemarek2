import { site } from "@/content/site";

// Mobile-only, CSS-only. Hidden while a field is focused (globals.css :has rule).
// DECISIONS.md #1: always visible on mobile rather than post-hero — zero JS spent.
export default function StickyMobileBar() {
  return (
    <div
      className="sticky-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-100 bg-paper-0 pb-[env(safe-area-inset-bottom)] md:hidden"
      role="navigation"
      aria-label="Actions rapides"
    >
      <a
        href={site.phone.href}
        aria-label={site.phone.ariaLabel}
        data-track="tel_tap"
        data-track-prop="sticky"
        className="flex min-h-[56px] items-center justify-center border-r border-ink-100 font-semibold text-ink-900"
      >
        Appeler
      </a>
      <a
        href={site.booking.depannage}
        data-track="booking_click"
        data-track-prop="sticky"
        className="flex min-h-[56px] items-center justify-center bg-accent-400 font-semibold text-ink-900"
      >
        Réserver un dépannage
      </a>
    </div>
  );
}
