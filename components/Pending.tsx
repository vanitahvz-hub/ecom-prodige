"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

export function Spinner({ size = 14 }: { size?: number }) {
  return <span className="spinner" style={{ width: size, height: size }} aria-hidden="true" />;
}

// Petit rond qui tourne dans un lien du menu pendant que sa page arrive.
export function LinkSpinner() {
  const { pending } = useLinkStatus();
  return pending ? <Spinner size={13} /> : null;
}

// Bouton de formulaire : il se grise et tourne dès le clic.
export function SubmitButton({ children, className, style, label }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; label?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} style={style} aria-label={label} disabled={pending} data-pending={pending}>
      {pending ? <Spinner /> : null}
      {children}
    </button>
  );
}

// Lien en forme de bouton, avec le même retour immédiat.
export function ButtonLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return <Link href={href} className={className}><LinkSpinner />{children}</Link>;
}

// Fine barre en haut de l'écran pendant un changement de page.
export function NavProgress() {
  const path = usePathname();
  const [from, setFrom] = useState<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin || a.pathname === location.pathname) return;
      setFrom(location.pathname);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return from !== null && from === path ? <div className="navprogress" aria-hidden="true" /> : null;
}
