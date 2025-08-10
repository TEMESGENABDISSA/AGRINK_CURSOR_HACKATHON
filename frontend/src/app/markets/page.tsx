"use client";
import Header from "../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import { useState } from "react";
import Link from "next/link";

type Market = { id: number; marketName: string; marketDays?: { dayOfWeek: string }[] };

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"] as const;

export default function MarketsPage() {
  const [day, setDay] = useState<string>("");
  const { data, isLoading } = useQuery({
    queryKey: ["markets", day],
    queryFn: async () => {
      const path = day ? `/markets/day/${encodeURIComponent(day)}` : "/markets";
      return (await api.get<Market[]>(path)).data;
    },
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-xl font-semibold">Marketplaces</h1>
          <select value={day} onChange={(e)=>setDay(e.target.value)} className="bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2">
            <option value="">All days</option>
            {days.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        {isLoading && <div>Loading…</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data?.map(m => (
            <Link href={`/markets/${m.id}`} key={m.id} className="card p-4 hover:border-primary/60 transition-colors">
              <div className="font-semibold">{m.marketName}</div>
              <div className="text-xs text-white/60">{m.marketDays?.map(md=>md.dayOfWeek).join(', ')}</div>
              <div className="text-xs text-primary mt-2">View products →</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}


