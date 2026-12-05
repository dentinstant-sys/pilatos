import { NextRequest } from "next/server";
import { getAllProducts } from "@/lib/products";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export async function GET(req: NextRequest) {
  const q = norm(req.nextUrl.searchParams.get("q") ?? "").trim();
  if (q.length < 2) return Response.json({ total: 0, items: [] });

  const index = (await getAllProducts()).map((p) => ({ p, text: norm(`${p.name} ${p.brand} ${p.category}`) }));
  const terms = q.split(/\s+/);
  const hits = index.filter(({ text }) => terms.every((t) => text.includes(t)));
  const items = hits.slice(0, 8).map(({ p }) => ({
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    price: p.price,
    listPrice: p.listPrice,
    image: p.images[0] ?? null,
  }));
  return Response.json({ total: hits.length, items });
}
