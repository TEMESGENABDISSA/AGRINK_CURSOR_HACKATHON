"use client";
import Link from "next/link";
import { API_URL } from "../lib/api";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description?: string | null;
    price: string | number;
    quantity: number;
    postedDate?: string;
    location?: { marketName: string } | null;
    media?: Array<{ url: string; type: string }>| null;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const mediaUrl = product.media?.[0]?.url
    ? (product.media[0].url.startsWith('/') ? `${API_URL}${product.media[0].url}` : product.media[0].url)
    : null;
  return (
    <Link href={`/products/${product.id}`} className="card p-4 flex flex-col gap-3 hover:border-primary/60 transition-colors">
      {mediaUrl ? (
        product.media?.[0]?.type?.startsWith('video/') ? (
          <video className="aspect-video w-full rounded-md" src={mediaUrl} controls />
        ) : (
          <img className="aspect-video w-full rounded-md object-cover" src={mediaUrl} alt={product.name} />
        )
      ) : (
        <div className="aspect-video w-full rounded-md bg-[#2A2A2A] grid place-items-center text-white/60">IMG</div>
      )}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-base leading-tight">{product.name}</h3>
          <p className="text-xs text-white/60">{product.location?.marketName ?? "Unknown market"}</p>
        </div>
        <div className="text-right">
          <div className="text-accent-yellow font-bold">${Number(product.price).toFixed(2)}</div>
          <div className="text-xs text-white/60">Qty {product.quantity}</div>
        </div>
      </div>
    </Link>
  );
}


