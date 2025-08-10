"use client";
import Header from "../../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";
import { useState } from "react";

export default function MarketPricesPage() {
  const [commodity, setCommodity] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["prices", commodity],
    queryFn: async () => (await api.get("/markets-extra/prices", { params: { commodity: commodity || undefined } })).data,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex items-center gap-2 mb-4">
          <h1 className="text-xl font-semibold">Market Prices</h1>
          <input value={commodity} onChange={(e)=>setCommodity(e.target.value)} placeholder="Commodity (e.g., tomatoes)" className="bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
        </div>
        {isLoading && <div>Loading…</div>}
        <div className="space-y-2">
          {data?.map((r: any) => (
            <div key={r.id} className="card p-3 flex justify-between">
              <div>{r.locationId} — {r.commodity}</div>
              <div className="text-accent-yellow font-semibold">${Number(r.price).toFixed(2)}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


