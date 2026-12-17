// Avatar rond, anneau bleu et point vert quand le compte est connecté.
export function Avatar({ seed, size, gap = "#0c0f17" }: { seed: string; size: number; gap?: string }) {
  const ring = Math.max(2, Math.round(size / 18));
  return (
    <span className="avatar" style={{ width: size, height: size, ["--ring-gap" as string]: gap }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/avatar/${encodeURIComponent(seed)}`} alt="" style={{ boxShadow: `0 0 0 ${ring}px ${gap}, 0 0 0 ${ring * 2}px #2f5bea` }} />
      <span className="avatar-dot" aria-hidden="true" />
    </span>
  );
}
