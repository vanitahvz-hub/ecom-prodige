"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { selectShop } from "@/app/actions";
import { Avatar } from "@/components/Avatar";
import { Icon, type IconName } from "@/components/Icon";
import { Mark } from "@/components/Mark";
import { LinkSpinner, SubmitButton } from "@/components/Pending";
import { STEP_PAGES } from "@/lib/steps";

type Item = { href: string; label: string; icon: IconName; step?: string; badge?: number };

export function Sidebar(props: {
  shops: { id: string; name: string; hex: string }[];
  currentId: string | null;
  name: string;
  avatarSeed: string;
  toValidate: number;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const step = (group: string): Item[] =>
    STEP_PAGES.filter((p) => p.group === group).map((p) => ({ href: `/${p.slug}`, label: p.title, icon: p.icon, step: p.step }));

  const groups: { label: string; items: Item[] }[] = [
    { label: "", items: [
      { href: "/", label: "Tableau de bord", icon: "home" },
      { href: "/a-valider", label: "À valider", icon: "tick", badge: props.toValidate },
    ] },
    { label: "Produit", items: step("Produit") },
    { label: "Marque et boutique", items: step("Marque et boutique") },
    { label: "Créatives", items: [...step("Créatives"), { href: "/veille", label: "Veille concurrentielle", icon: "eye" }] },
    { label: "Lancement", items: step("Lancement") },
    { label: "Clients", items: [{ href: "/service-client", label: "Service client", icon: "chat" }] },
    { label: "Système", items: [
      { href: "/automatisations", label: "Automatisations", icon: "sliders" },
      { href: "/integrations", label: "Intégrations", icon: "plug" },
    ] },
  ];

  const current = props.shops.find((s) => s.id === props.currentId);
  const index = current ? props.shops.indexOf(current) + 1 : 0;

  return (
    <aside className="side">
      <div className="glow" aria-hidden="true"><span /><span /><span /></div>
      <Link href="/" className="brand"><Mark />Ecom Prodige</Link>

      <div className="switch" ref={box}>
        <button type="button" className="switch-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/shopify.png" alt="" />
          <span style={{ flex: 1, minWidth: 0 }}>
            <span className="switch-name">{current && <span className="dot" style={{ background: current.hex }} />}{current ? current.name : "Aucune boutique"}</span>
            <span className="switch-sub">{current ? `Boutique ${index} sur ${props.shops.length}` : "Crée ta première boutique"}</span>
          </span>
          <Icon name="updown" size={15} style={{ color: "#c3c8d4" }} />
        </button>
        {open && (
          <div className="menu" role="menu">
            {props.shops.map((s) => (
              <form key={s.id} action={async (f) => { await selectShop(f); setOpen(false); }} data-current={s.id === props.currentId}>
                <input type="hidden" name="id" value={s.id} />
                <SubmitButton className="menu-shop">
                  <span className="shop-tile" style={{ background: s.hex }}>{s.name.slice(0, 1).toUpperCase()}</span>
                  <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>
                  {s.id === props.currentId && <Icon name="tick" size={16} style={{ color: "#8fa6ff" }} />}
                </SubmitButton>
              </form>
            ))}
            <Link href="/boutiques/nouvelle" role="menuitem" className="menu-new" onClick={() => setOpen(false)}>
              <Icon name="plus" size={16} />Créer une boutique
            </Link>
          </div>
        )}
      </div>

      <nav className="nav" aria-label="Menu principal">
        {groups.map((g) => (
          <div className="nav-group" key={g.label || "accueil"}>
            {g.label && <div className="nav-label">{g.label}</div>}
            {g.items.map((it) => (
              <Link key={it.href} href={it.href} className="nav-link" aria-current={path === it.href ? "page" : undefined}>
                <Icon name={it.icon} />
                <span>{it.label}</span>
                <span className="nav-end"><LinkSpinner />{it.step && <span className="nav-step">{it.step}</span>}</span>
                {it.badge ? <span className="nav-badge">{it.badge}</span> : null}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <Link href="/profil" className="me" aria-label="Ouvrir mon profil">
        <Avatar seed={props.avatarSeed} size={38} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span className="me-name">{props.name}</span>
          <span className="me-sub">
            En ligne, {props.shops.length} {props.shops.length > 1 ? "boutiques" : "boutique"}
          </span>
        </span>
        <LinkSpinner />
      </Link>
    </aside>
  );
}
