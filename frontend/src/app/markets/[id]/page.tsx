"use client";
import Header from "../../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";
import { useParams } from "next/navigation";
import ProductCard from "../../../components/ProductCard";

export default function MarketDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: market } = useQuery({ queryKey: ["market", id], queryFn: async () => (await api.get(`/markets`)).data.find((m: any) => String(m.id) === id), enabled: Boolean(id) });
  const { data: products } = useQuery({
    queryKey: ["products", { marketId: id }],
    queryFn: async () => (await api.get(`/products/search`, { params: { marketId: id } })).data,
    enabled: Boolean(id),
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-2">{market?.marketName || 'Market'}</h1>
        <div className="text-white/60 text-sm mb-4">Open days: {market?.marketDays?.map((d: any)=>d.dayOfWeek).join(', ') || '—'}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products?.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
    </div>
  );
}


