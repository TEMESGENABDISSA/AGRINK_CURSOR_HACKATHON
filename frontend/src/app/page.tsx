"use client";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { useMemo, useState } from "react";
import { useAppSelector } from "../store/hooks";

type Product = {
  id: number;
  name: string;
  description?: string | null;
  price: string | number;
  quantity: number;
  postedDate?: string;
  location?: { marketName: string } | null;
};

type Market = { id: number; marketName: string };

export default function Home() {
  const user = useAppSelector((s) => s.auth.user);
  const [day, setDay] = useState<string>("");
  const [marketId, setMarketId] = useState<string>("");

  const { data: markets } = useQuery({
    queryKey: ["markets"],
    queryFn: async () => (await api.get<Market[]>("/markets")).data,
  });

  const queryKey = useMemo(() => ["products", { day, marketId }], [day, marketId]);

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const params: Record<string, string> = {};
      if (day) params.day = day;
      if (marketId) params.marketId = marketId;
      const path = day || marketId ? "/products/search" : "/products";
      return (await api.get<Product[]>(path, { params })).data;
    },
    enabled: Boolean(user),
  });

  const { data: trending } = useQuery({
    queryKey: ["trending"],
    queryFn: async () => (await api.get<Product[]>("/products/trending")).data,
    enabled: !user,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">{user ? 'Live Product Feed' : 'Trending Products'}</h1>
          {user && (
          <div className="flex items-center gap-2">
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
              aria-label="Filter by day"
            >
              <option value="">All days</option>
              {[
                "Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",
              ].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <select
              value={marketId}
              onChange={(e) => setMarketId(e.target.value)}
              className="bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
              aria-label="Filter by market"
            >
              <option value="">All markets</option>
              {markets?.map((m) => (
                <option key={m.id} value={String(m.id)}>{m.marketName}</option>
              ))}
            </select>
          </div>
          )}
        </div>
        {user ? (
          <>
            {isLoading && <div>Loading…</div>}
            {error && <div className="text-red-400">Failed to load products</div>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {data?.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {trending?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
