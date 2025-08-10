"use client";
import Header from "../../components/Header";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";

type Crop = {
  id: number;
  farmerId: number;
  cropName: string;
  expectedHarvestDate?: string | null;
  quantityAvailable?: number | null;
};

export default function FarmerCropsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["farmer-crops"],
    queryFn: async () => (await api.get<Crop[]>("/farmer-crops/mine")).data,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">My Crops</h1>
          <Link href="/farmer-crops/new" className="btn-primary">Add Crop</Link>
        </div>
        {isLoading && <div>Loading…</div>}
        {error && <div className="text-red-400">Failed to load</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.map(c => (
            <div key={c.id} className="card p-4">
              <div className="font-semibold">{c.cropName}</div>
              <div className="text-white/70 text-sm">Harvest: {c.expectedHarvestDate ? new Date(c.expectedHarvestDate).toLocaleDateString() : '—'}</div>
              <div className="text-white/70 text-sm">Qty: {c.quantityAvailable ?? '—'}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


