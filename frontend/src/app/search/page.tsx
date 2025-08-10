"use client";
import Header from "../../components/Header";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import ProductCard from "../../components/ProductCard";

export default function SearchPage() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const { data, isLoading } = useQuery({
    queryKey: ["search", q],
    queryFn: async () => (await api.get(`/products/search`, { params: { q } })).data,
    enabled: q.length > 0,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Search: {q}</h1>
        {isLoading && <div>Loading…</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data?.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
    </div>
  );
}


