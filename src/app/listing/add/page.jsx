"use client";

import { useState, useRef } from "react";
import {
  ArrowLeft,
  Save,
  Package,
  DollarSign,
  Tag,
  Info,
  ImageIcon,
  UploadCloud,
  X,
  Scale,
  Hash,
  Truck,
} from "lucide-react";
import Link from "next/link";

export default function AddProductPage() {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    brand: "",
    category: "",
    price: "",
    discountPrice: "",
    stock: "",
    weight: "",
    tags: "",
    shipping: "standard",
    status: "Active",
    description: "",
    featured: false,
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    }
  }

  function removeImage() {
    setForm({ ...form, image: null });
    setPreview(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitting Product:", form);
  }

  return (
   <div className="min-h-screen bg-[#F8FAFC] px-4 pt-8 pb-8 sm:px-6 lg:px-10 font-sans text-slate-900">
      
      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="flex items-center gap-5">
          <Link
            href="/listing"
            className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 shadow-sm transition-all group"
          >
            <ArrowLeft size={20} className="text-slate-500 group-hover:text-slate-900" />
          </Link>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              New Product
            </h1>
            <p className="text-slate-500 font-medium">
              Add details to your global inventory
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
            Discard
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
          >
            <Save size={18} />
            Publish Product
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* GENERAL INFO */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Info size={18} />
              </div>
              <h2 className="text-lg font-bold">General Information</h2>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                Product Title
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ex: Sony WH-1000XM5 Wireless Headphones"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                  SKU Code
                </label>
                <div className="relative">
                  <Hash className="absolute left-3 top-3.5 text-slate-300" size={16} />
                  <input
                    name="sku"
                    value={form.sku}
                    onChange={handleChange}
                    placeholder="PROD-001"
                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                  Brand Name
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-3.5 text-slate-300" size={16} />
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    placeholder="Sony"
                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe the product's key features..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* MEDIA */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <ImageIcon size={18} />
              </div>
              <h2 className="text-lg font-bold">Product Media</h2>
            </div>

            {!preview ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center hover:bg-slate-50 hover:border-indigo-400 transition-all cursor-pointer group"
              >
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud size={32} />
                </div>
                <p className="font-bold text-slate-700">Click to upload image</p>
                <p className="text-sm text-slate-400 mt-1">PNG, JPG or WEBP (Max 5MB)</p>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImage}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 group">
                <img src={preview} alt="Preview" className="w-full h-64 object-cover" />

                <button
                  onClick={removeImage}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur shadow-lg rounded-full text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-8">

          {/* STATUS */}
          <div className="bg-white p-7 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 block">
                Product Status
              </label>

              <div className="flex p-1 bg-slate-100 rounded-xl">
                {["Active", "Inactive"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm({ ...form, status: s })}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                      form.status === s
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-slate-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white outline-none"
              >
                <option value="">Select Category</option>
                <option>Electronics</option>
                <option>Accessories</option>
                <option>Clothing</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex flex-col">
                <span className="text-sm font-bold">Featured Product</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                  Promote to homepage
                </span>
              </div>

              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="w-5 h-5 accent-indigo-600 rounded-lg"
              />
            </div>
          </div>

        </div>
      </form>
    </div>
  );
}