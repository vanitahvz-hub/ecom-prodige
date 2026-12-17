import { createAvatar } from "@dicebear/core";
import { avataaars } from "@dicebear/collection";

// Avatar généré à partir d'un mot-clé : le même mot-clé donne toujours le même avatar.
export async function GET(_request: Request, { params }: { params: Promise<{ seed: string }> }) {
  const { seed } = await params;
  const svg = createAvatar(avataaars, { seed: seed.slice(0, 80), backgroundColor: ["1b2233"] }).toString();
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "private, max-age=86400, immutable" },
  });
}
