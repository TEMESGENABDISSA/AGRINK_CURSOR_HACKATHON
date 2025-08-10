"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api, API_URL } from "../lib/api";

type Product = {
  id: number;
  name: string;
  price: number | string;
  media?: Array<{ url: string; type: string }> | null;
};

export default function FooterShowcase() {
  const { data } = useQuery({
    queryKey: ["trending"],
    queryFn: async () => (await api.get<Product[]>("/products/trending")).data,
  });

  return (
    <footer className="mt-8 border-t border-white/10 bg-[#121212]">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white/80">Trending products</h2>
          <Link href="/search" className="text-xs text-primary hover:underline">See all</Link>
        </div>
        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]" style={{scrollBehavior:'smooth'}}>
          <div className="grid grid-flow-col auto-cols-[180px] gap-3 pb-2">
            {data?.map((p) => {
              const m = p.media?.[0];
              const src = m?.url ? (m.url.startsWith('/') ? `${API_URL}${m.url}` : m.url) : undefined;
              return (
                <Link key={p.id} href={`/products/${p.id}`} className="rounded-lg border border-white/10 bg-[#1b1b1b] hover:border-primary/60 transition-colors">
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-[#2a2a2a]">
                    {src ? (
                      m?.type?.startsWith('video/') ? (
                        <video className="w-full h-full object-cover" src={src} />
                      ) : (
                        <img className="w-full h-full object-cover" src={src} alt={p.name} />
                      )
                    ) : null}
                  </div>
                  <div className="p-2">
                    <div className="text-xs font-medium truncate">{p.name}</div>
                    <div className="text-xs text-accent-yellow">${Number(p.price).toFixed(2)}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}


