import { reframe } from "@/content/home";
import SectionHeading from "./SectionHeading";
import { container, section } from "./ui";

// Text nodes joined by a hairline — never a benefit grid, never pictograms.
export default function MechanismChain() {
  return (
    <section className={`${section} border-y border-ink-100 bg-paper-0`}>
      <div className={container}>
        <SectionHeading kicker={reframe.overline} title={reframe.h2} />
        <p className="mt-5 max-w-measure text-body text-ink-700">{reframe.body}</p>
        <ol className="mt-10 flex flex-col gap-0 lg:flex-row lg:gap-6">
          {reframe.chain.map((node, i) => (
            <li key={node.label} className="relative flex-1 border-l border-ink-100 py-4 pl-5 lg:border-l-0 lg:border-t lg:py-5 lg:pl-0 lg:pr-4 lg:pt-5">
              <p className="text-caption font-semibold uppercase tracking-wide text-ink-900">
                {i + 1}. {node.label}
              </p>
              <p className="mt-2 text-small text-ink-700">{node.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
