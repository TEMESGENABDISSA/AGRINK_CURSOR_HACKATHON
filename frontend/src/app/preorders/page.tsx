"use client";
import Header from "../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";

export default function PreordersPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["preorders"],
    queryFn: async () => (await api.get("/preorders/mine")).data,
  });
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">My Preorders</h1>
        {isLoading && <div>Loading…</div>}
        {error && <div className="text-red-400">Failed to load</div>}
        <div className="space-y-3">
          {data?.map((p: any) => (
            <div key={p.id} className="card p-4">
              <div className="font-semibold">{p.crop?.cropName}</div>
              <div className="text-white/70 text-sm">Qty: {p.quantity} — Status: {p.status}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


