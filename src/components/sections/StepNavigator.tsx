import Image from "next/image";
import type { HowItWorksStep } from "@/lib/content";
import ValueIcon from "@/components/shared/ValueIcon";

// One-line drawings for the four planning steps. A step added later in the
// admin has no drawing and shows its icon instead.
const STEP_DRAWINGS: Record<string, string> = {
  "introductory-call": "/how-it-works/step-introductory-call.jpg",
  "onboarding-planning": "/how-it-works/step-onboarding-planning.jpg",
  "design-execution": "/how-it-works/step-design-execution.jpg",
  "wedding-day": "/how-it-works/step-wedding-day.jpg",
};

/**
 * Step navigator: a large soft-tint circle holding a line drawing, with a bold
 * label underneath — matches the reference site's clean, evenly-spaced row
 * (no pill borders, no connecting lines). Real anchor links (`#slug`)
 * smooth-scroll via the site-wide `scroll-behavior: smooth`, no extra JS.
 */
export default function StepNavigator({ steps }: { steps: HowItWorksStep[] }) {
  return (
    <nav aria-label="Planning steps" className="mt-12">
      <ol className="mx-auto flex max-w-3xl flex-wrap items-start justify-center gap-x-10 gap-y-10 sm:flex-nowrap sm:justify-between">
        {steps.map((step) => (
          <li key={step.slug} className="flex w-28 flex-none flex-col items-center gap-4 sm:w-auto">
            <a href={`#${step.slug}`} className="group flex flex-col items-center gap-4">
              <span className="flex h-24 w-24 flex-none items-center justify-center rounded-full bg-gold/10 text-maroon transition-colors group-hover:bg-gold/20 sm:h-28 sm:w-28">
                {STEP_DRAWINGS[step.slug] ? (
                  // Multiply drops the drawing's white background into the page.
                  <Image
                    src={STEP_DRAWINGS[step.slug]}
                    alt=""
                    width={256}
                    height={256}
                    className="h-full w-full scale-110 object-contain mix-blend-multiply"
                  />
                ) : (
                  <ValueIcon name={step.icon} className="h-10 w-10 sm:h-11 sm:w-11" />
                )}
              </span>
              <span className="text-sm font-semibold text-ink sm:text-base">
                {step.navLabel || step.title}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
