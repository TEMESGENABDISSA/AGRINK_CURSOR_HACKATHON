"use client";
import Header from "../../components/Header";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { useQuery } from "@tanstack/react-query";
import { api, API_URL } from "../../lib/api";
import Link from "next/link";

export default function ProfilePage() {
  const user = useSelector((s: RootState) => s.auth.user);
  const { data: myProducts } = useQuery({
    queryKey: ["my-products"],
    queryFn: async () => (await api.get("/products/mine")).data,
    enabled: Boolean(user && (user.role === 'seller' || user.role === 'admin')),
  });
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Profile</h1>
        {user ? (
          <div className="card p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-[#2a2a2a]">
              {user.profilePicture ? (
                <img className="w-full h-full object-cover" src={user.profilePicture.startsWith('/') ? `http://localhost:4000${user.profilePicture}` : user.profilePicture} alt={user.name} />
              ) : null}
            </div>
            <div>
              <div className="font-semibold">{user.name}</div>
              <div className="text-white/70">{user.email}</div>
              <div className="text-white/70 text-sm">Role: {user.role}</div>
            </div>
          </div>
        ) : (
          <div className="text-white/70">Please login.</div>
        )}

        {(user && (user.role === 'seller' || user.role === 'admin')) && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold">My Listings</h2>
              <Link href="/products/new" className="btn-primary">Post</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myProducts?.map((p: any) => (
                <div key={p.id} className="card p-3 flex flex-col gap-2">
                  <div className="aspect-video rounded-md overflow-hidden bg-[#2a2a2a]">
                    {p.media?.[0]?.type?.startsWith('video/') ? (
                      <video className="w-full h-full" src={`${p.media[0].url.startsWith('/') ? API_URL : ''}${p.media[0].url}`} />
                    ) : (
                      p.media?.[0]?.url ? <img className="w-full h-full object-cover" src={`${p.media[0].url.startsWith('/') ? API_URL : ''}${p.media[0].url}`} /> : null
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-medium truncate">{p.name}</div>
                    <div className="text-accent-yellow">${Number(p.price).toFixed(2)}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/products/edit/${p.id}`} className="rounded-md border border-white/10 px-3 py-1">Edit</Link>
                    <button className="rounded-md border border-red-500/40 text-red-400 px-3 py-1" onClick={async ()=>{
                      if (!confirm('Remove this product?')) return;
                      await api.delete(`/products/${p.id}`);
                      location.reload();
                    }}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


