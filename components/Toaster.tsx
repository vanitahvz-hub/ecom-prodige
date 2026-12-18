"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

// Confirmation discrète en bas de l'écran. Elle disparaît seule après quatre secondes.
export function Toaster({ flash }: { flash: { id: string; message: string } | null }) {
  const [gone, setGone] = useState<string | null>(null);
  const id = flash?.id;

  useEffect(() => {
    if (!id) return;
    document.cookie = "flash=; Max-Age=0; path=/";
    const timer = setTimeout(() => setGone(id), 4000);
    return () => clearTimeout(timer);
  }, [id]);

  const shown = flash && flash.id !== gone ? flash : null;

  return (
    <div className="toasts" role="status" aria-live="polite">
      {shown && (
        <div className="toast" key={shown.id}>
          <span className="toast-tick"><Icon name="tick" size={14} /></span>
          {shown.message}
        </div>
      )}
    </div>
  );
}
