import { trustStrip } from "@/content/home";
import { container } from "./ui";

// One line, static, every claim substantiated. Kills the scam-fear before he scrolls.
export default function TrustStrip() {
  return (
    <div className="border-y border-ink-100 bg-paper-0">
      <ul className={`${container} flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-caption text-ink-700`}>
        {trustStrip.items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span aria-hidden className="text-ink-500">·</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
