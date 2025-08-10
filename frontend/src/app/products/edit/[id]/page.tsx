"use client";
import Header from "../../../../components/Header";
import { useQuery } from "@tanstack/react-query";
import { api, API_URL } from "../../../../lib/api";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function EditProductPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const { data } = useQuery({ queryKey: ["product", id], queryFn: async () => (await api.get(`/products/${id}`)).data, enabled: Boolean(id) });
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | string>("");
  const [quantity, setQuantity] = useState<number | string>("");
  const [locationId, setLocationId] = useState<string>("");
  const [availableDay, setAvailableDay] = useState<string>("");
  const [images, setImages] = useState<FileList | null>(null);
  const [video, setVideo] = useState<File | null>(null);

  const filled = data as any;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = new FormData();
    if (name) form.append('name', name); else if (filled?.name) form.append('name', filled.name);
    if (description) form.append('description', description); else if (filled?.description) form.append('description', filled.description);
    if (price !== "") form.append('price', String(price));
    if (quantity !== "") form.append('quantity', String(quantity));
    if (locationId) form.append('locationId', locationId);
    if (availableDay) form.append('availableDay', availableDay);
    if (images) Array.from(images).forEach(f => form.append('media', f));
    if (video) form.append('media', video);
    await api.post(`/products/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
    router.push('/profile');
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Edit Product</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <input defaultValue={filled?.name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <textarea defaultValue={filled?.description} onChange={(e)=>setDescription(e.target.value)} placeholder="Description" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input defaultValue={filled?.price} onChange={(e)=>setPrice(e.target.value)} placeholder="Price" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input defaultValue={filled?.quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Quantity" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input defaultValue={filled?.locationId} onChange={(e)=>setLocationId(e.target.value)} placeholder="Location ID" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <select defaultValue={filled?.availableDay || ''} onChange={(e)=>setAvailableDay(e.target.value)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2">
            <option value="">Market day</option>
            {['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
          <label className="block text-sm text-white/70">New images (optional)</label>
          <input type="file" multiple accept="image/*" onChange={(e)=>setImages(e.target.files)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <label className="block text-sm text-white/70">New video (optional)</label>
          <input type="file" accept="video/*" onChange={(e)=>setVideo(e.target.files?.[0] || null)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <button className="btn-primary">Save</button>
        </form>
      </main>
    </div>
  );
}


