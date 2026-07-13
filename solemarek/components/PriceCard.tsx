import { etiquette } from "./ui";

type Props = {
  h3: string;
  price: string;
  includes: readonly string[];
  cta: string;
  href: string;
  caption: string;
  id?: string;
  trackProp: string;
};

// One offer, one price, one CTA. Max two abreast — the two offers don't compete.
export default function PriceCard({ h3, price, includes, cta, href, caption, id, trackProp }: Props) {
  return (
    <article id={id} className="flex flex-col rounded-card border border-ink-100 bg-paper-0 p-6 md:p-8">
      <h3 className="font-display text-h3 text-ink-900">{h3}</h3>
      <p className="mt-4"><span className={etiquette}>{price}</span></p>
      <ul className="mt-6 space-y-2 text-small text-ink-700">
        {includes.map((line) => (
          <li key={line} className="flex gap-2">
            <span aria-hidden>—</span>
            {line}
          </li>
        ))}
      </ul>
      <a
        href={href}
        data-track="booking_click"
        data-track-prop={trackProp}
        className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-control border border-ink-900 bg-accent-400 px-6 py-3 font-semibold text-ink-900 transition-colors duration-150 hover:bg-accent-300 active:translate-y-px"
      >
        {cta}
      </a>
      <p className="mt-3 text-caption text-ink-500">{caption}</p>
    </article>
  );
}
