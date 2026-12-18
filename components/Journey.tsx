import Link from "next/link";
import { Icon } from "@/components/Icon";
import { STEP_PAGES } from "@/lib/steps";

// La frise des dix étapes. `step` est l'étape de la boutique, `here` la page ouverte.
export function Journey({ step, here }: { step: number; here?: string }) {
  const current = [...STEP_PAGES].reverse().find((p) => p.first <= step) ?? STEP_PAGES[0];
  return (
    <ol className="journey" aria-label="Les dix étapes du parcours">
      {STEP_PAGES.map((p) => {
        const state = p.first < current.first ? "done" : p.slug === current.slug ? "now" : "next";
        return (
          <li key={p.slug} className="journey-step" data-state={state} data-here={p.slug === here}>
            <Link href={`/${p.slug}`} className="journey-link" aria-current={p.slug === here ? "page" : undefined}>
              <span className="journey-node">{state === "done" ? <Icon name="tick" size={15} /> : p.step}</span>
              <span className="journey-name">{p.title}</span>
              <span className="journey-state">{state === "done" ? "Fait" : state === "now" ? "En cours" : "À venir"}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
