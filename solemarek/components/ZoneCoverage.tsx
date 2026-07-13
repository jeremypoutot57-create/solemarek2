import { zone } from "@/content/home";
import SectionHeading from "./SectionHeading";
import { container, section } from "./ui";

// Named quartiers are proof; the perimeter sentence is the scope boundary. No map iframe.
export default function ZoneCoverage() {
  return (
    <section id="zone" className={`${section} ${container}`}>
      <SectionHeading kicker={zone.overline} title={zone.h2} />
      <p className="mt-5 max-w-measure text-body text-ink-700">{zone.body}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {zone.chips.map((chip) => (
          <li key={chip} className="rounded-chip bg-ink-50 px-3 py-1.5 text-caption text-ink-700">{chip}</li>
        ))}
      </ul>
    </section>
  );
}
