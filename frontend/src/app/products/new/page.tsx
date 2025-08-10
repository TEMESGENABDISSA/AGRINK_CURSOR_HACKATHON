"use client";
import Header from "../../../components/Header";
import { useState } from "react";
import { api } from "../../../lib/api";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [locationId, setLocationId] = useState("");
  const [availableDay, setAvailableDay] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [imageFiles, setImageFiles] = useState<FileList | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const form = new FormData();
      form.append('name', name);
      form.append('description', description);
      form.append('price', String(price));
      form.append('quantity', String(quantity));
      if (locationId) form.append('locationId', locationId);
      if (availableDay) form.append('availableDay', availableDay);
      if (imageFiles) Array.from(imageFiles).forEach(f => form.append('media', f));
      if (videoFile) form.append('media', videoFile);
      await api.post("/products", form, { headers: { 'Content-Type': 'multipart/form-data' } });
      router.push("/");
    } catch (err) {
      setError("Failed to create product (are you logged in as seller?)");
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Post Product</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Description" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={price} onChange={(e)=>setPrice(Number(e.target.value))} placeholder="Price" type="number" step="0.01" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={quantity} onChange={(e)=>setQuantity(Number(e.target.value))} placeholder="Quantity" type="number" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <label className="block text-sm text-white/70">Product images</label>
          <input type="file" multiple accept="image/*" onChange={(e)=>setImageFiles(e.target.files)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <label className="block text-sm text-white/70">Product video (optional)</label>
          <input type="file" accept="video/*" onChange={(e)=>setVideoFile(e.target.files?.[0] || null)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <select value={locationId} onChange={(e)=>setLocationId(e.target.value)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2">
            <option value="">Select market location</option>
            <option value="1">Addis Ababa</option>
            <option value="2">Holeta</option>
            <option value="3">Merkato</option>
          </select>
          <select value={availableDay} onChange={(e)=>setAvailableDay(e.target.value)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2">
            <option value="">Market day</option>
            {['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button className="btn-primary">Create</button>
        </form>
      </main>
    </div>
  );
}


