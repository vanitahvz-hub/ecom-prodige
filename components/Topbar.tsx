"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { selectShop, setTheme, signOut } from "@/app/actions";
import { Icon, type IconName } from "@/components/Icon";
import { Spinner } from "@/components/Pending";
import { STEP_PAGES } from "@/lib/steps";

type Command = { id: string; label: string; hint: string; icon: IconName; dot?: string; run: () => void };

// Barre du haut : recherche rapide (Ctrl + K) et thème clair ou sombre.
export function Topbar(props: { shops: { id: string; name: string; hex: string }[]; currentId: string | null; theme: "light" | "dark" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [busy, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const current = props.shops.find((s) => s.id === props.currentId);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => router.push(href);
    const pages: Command[] = [
      { id: "/", label: "Tableau de bord", hint: "Page", icon: "home", run: go("/") },
      { id: "/a-valider", label: "À valider", hint: "Page", icon: "tick", run: go("/a-valider") },
      ...STEP_PAGES.map((p) => ({ id: p.slug, label: p.title, hint: `Étape ${p.step}`, icon: p.icon, run: go(`/${p.slug}`) })),
      { id: "/veille", label: "Veille concurrentielle", hint: "Page", icon: "eye", run: go("/veille") },
      { id: "/service-client", label: "Service client", hint: "Page", icon: "chat", run: go("/service-client") },
      { id: "/automatisations", label: "Automatisations", hint: "Page", icon: "sliders", run: go("/automatisations") },
      { id: "/integrations", label: "Intégrations", hint: "Page", icon: "plug", run: go("/integrations") },
      { id: "/profil", label: "Mon profil", hint: "Page", icon: "user", run: go("/profil") },
    ];
    const shops: Command[] = props.shops
      .filter((s) => s.id !== props.currentId)
      .map((s) => ({
        id: `shop-${s.id}`, label: `Passer sur ${s.name}`, hint: "Boutique", icon: "store", dot: s.hex,
        run: () => startTransition(async () => { const f = new FormData(); f.set("id", s.id); await selectShop(f); }),
      }));
    const actions: Command[] = [
      { id: "new-shop", label: "Créer une boutique", hint: "Action", icon: "plus", run: go("/boutiques/nouvelle") },
      { id: "theme", label: props.theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre", hint: "Action", icon: props.theme === "dark" ? "sun" : "moon", run: () => startTransition(() => setTheme(props.theme === "dark" ? "light" : "dark")) },
      { id: "out", label: "Se déconnecter", hint: "Action", icon: "out", run: () => startTransition(() => signOut()) },
    ];
    return [...pages, ...shops, ...actions];
  }, [props.shops, props.currentId, props.theme, router]);

  const plain = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const results = commands.filter((c) => plain(c.label).includes(plain(query.trim())));
  const active = Math.min(index, Math.max(0, results.length - 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setQuery(""); setIndex(0); setOpen((v) => !v); }
      else if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const show = () => { setQuery(""); setIndex(0); setOpen(true); };

  const run = (c: Command | undefined) => { if (!c) return; setOpen(false); c.run(); };

  return (
    <>
      <div className="topbar">
        <button type="button" className="search" onClick={show} aria-haspopup="dialog">
          <Icon name="search" size={16} />
          <span>Aller à une page, changer de boutique…</span>
          <kbd>Ctrl K</kbd>
        </button>
        {current && (
          <span className="topshop"><span className="dot" style={{ background: current.hex }} />{current.name}</span>
        )}
        <button type="button" className="iconbtn" aria-label={props.theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre"} onClick={() => startTransition(() => setTheme(props.theme === "dark" ? "light" : "dark"))}>
          {busy ? <Spinner size={15} /> : <Icon name={props.theme === "dark" ? "sun" : "moon"} size={17} />}
        </button>
      </div>

      {open && (
        <div className="veil" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Recherche rapide">
            <div className="palette-input">
              <Icon name="search" size={18} />
              <input
                ref={input} autoFocus value={query} placeholder="Tape le nom d’une page ou d’une boutique" aria-label="Recherche rapide"
                onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setIndex(Math.min(active + 1, results.length - 1)); }
                  else if (e.key === "ArrowUp") { e.preventDefault(); setIndex(Math.max(active - 1, 0)); }
                  else if (e.key === "Enter") { e.preventDefault(); run(results[active]); }
                }}
              />
              <kbd>Échap</kbd>
            </div>
            <ul className="palette-list" role="listbox">
              {results.map((c, i) => (
                <li key={c.id} role="option" aria-selected={i === active}>
                  <button type="button" className="palette-item" data-on={i === active} onMouseEnter={() => setIndex(i)} onClick={() => run(c)}>
                    {c.dot ? <span className="dot" style={{ background: c.dot, margin: "0 4px" }} /> : <Icon name={c.icon} size={17} />}
                    <span style={{ flex: 1 }}>{c.label}</span>
                    <span className="palette-hint">{c.hint}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="palette-empty">Rien ne correspond à « {query} ».</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
