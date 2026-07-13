import { mirror } from "@/content/home";
import { container, section } from "./ui";

// The barest section on the page, on purpose: no card, no border, no heading.
// The words carry it or they fail.
export default function Mirror() {
  return (
    <section className={`${section} ${container}`}>
      <div className="max-w-measure space-y-5">
        {mirror.lines.map((line) => (
          <p key={line} className="text-lead text-ink-900">{line}</p>
        ))}
      </div>
    </section>
  );
}
