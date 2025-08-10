"use client";
import Header from "../../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api, API_URL } from "../../../lib/api";
import { useAppSelector } from "../../../store/hooks";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const user = useAppSelector(s => s.auth.user);
  const { data, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => (await api.get(`/products/${id}`)).data,
    enabled: Boolean(id),
  });
  const media: Array<{ url: string; type?: string }> = useMemo(() => (Array.isArray((data as any)?.media) ? (data as any).media : []), [data]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!media || media.length === 0) { setSelected(0); return; }
    const firstImageIdx = media.findIndex((m) => !(m.type || "").startsWith("video/"));
    setSelected(firstImageIdx >= 0 ? firstImageIdx : 0);
  }, [media]);
  

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-6">
        {isLoading && <div>Loading…</div>}
        {error && <div className="text-red-400">Failed to load product</div>}
        {data && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg bg-[#2A2A2A] p-2">
              {media.length > 0 ? (
                <div className="space-y-2">
                  <div className="aspect-video rounded-md overflow-hidden">
                    {(media[selected]?.type || '').startsWith('video/') ? (
                      <video className="w-full h-full" src={`${media[selected].url.startsWith('/') ? API_URL : ''}${media[selected].url}`} controls playsInline />
                    ) : (
                      <img className="w-full h-full object-cover" src={`${media[selected].url.startsWith('/') ? API_URL : ''}${media[selected].url}`} alt={data.name} />
                    )}
                  </div>
                  {media.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {media.slice(0, 8).map((m, i) => (
                        <button type="button" key={i} onClick={() => setSelected(i)} className={`aspect-video overflow-hidden rounded-md border ${i===selected ? 'border-primary' : 'border-transparent'}`}>
                          {m.type?.startsWith('video/') ? (
                            <video className="w-full h-full object-cover" src={`${m.url.startsWith('/') ? API_URL : ''}${m.url}`} muted playsInline />
                          ) : (
                            <img className="w-full h-full object-cover" src={`${m.url.startsWith('/') ? API_URL : ''}${m.url}`} alt={data.name} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="aspect-video rounded-md grid place-items-center text-white/60">No media</div>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <h1 className="text-2xl font-semibold">{data.name}</h1>
              <div className="text-accent-yellow font-bold text-xl">${Number(data.price).toFixed(2)}</div>
              <p className="text-white/80">{data.description}</p>
              <div className="text-white/70 text-sm">Market: {data.location?.marketName ?? 'Unknown'} {data.availableDay ? `(${data.availableDay})` : ''}</div>
              {(() => {
                const sellerId = (data as any)?.seller?.id;
                const canInteract = !!user && (user.role === 'buyer' || (user.role === 'seller' && sellerId !== user.id));
                return canInteract;
              })() && (
                <div className="flex gap-3 mt-2">
                  <button className="btn-primary" onClick={async ()=>{
                    try {
                      const order = await api.post('/orders', { productId: Number(id), quantity: 1 });
                      const init = await api.post('/payments/init', { orderId: order.data.id, provider: 'telebirr' });
                      if (init.data?.checkoutUrl) {
                        window.location.href = init.data.checkoutUrl;
                      }
                    } catch (e) {
                      alert('Failed to start payment');
                    }
                  }}>Buy Now</button>
                  {user && user.role === 'buyer' && (
                  <button className="rounded-md px-4 py-2 bg-[#1E1E1E] border border-white/10" onClick={async ()=>{
                    const offer = prompt('Enter offer price');
                    if (!offer) return;
                    try {
                      await api.post('/negotiations', { productId: Number(id), offerPrice: Number(offer), sellerId: data.seller?.id });
                      alert('Offer sent');
                    } catch { alert('Failed to send offer'); }
                  }}>Make Offer</button>
                  )}
                  <button className="rounded-md px-4 py-2 bg-secondary/20 border border-secondary/40" onClick={()=>{
                    const sellerId = (data as any)?.seller?.id;
                    if (sellerId) router.push(`/chat?with=${sellerId}`);
                    else router.push('/chat');
                  }}>Chat</button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


