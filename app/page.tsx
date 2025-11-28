"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Item = {
  id: string;
  title: string;
  description: string;
  category: "Food" | "Clothes" | "Electronics" | "Other";
  location: string;
  imageUrl: string;
  condition: "New" | "Good" | "Used";
  postedBy: string;
  postedAt: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

const categories = ["All", "Food", "Clothes", "Electronics", "Other"] as const;
type CategoryFilter = (typeof categories)[number];

const locations = [
  "All",
  "Leander, TX",
  "Austin, TX",
  "Cedar Park, TX",
  "Round Rock, TX",
] as const;
type LocationFilter = (typeof locations)[number];

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [selectedLocation, setSelectedLocation] =
    useState<LocationFilter>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_BASE}/items`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: Item[] = await res.json();
        setItems(data);
      } catch (err: any) {
        console.error("Failed to load items:", err);
        setError("Could not load items from server.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const visibleItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }

      if (selectedLocation !== "All" && item.location !== selectedLocation) {
        return false;
      }

      if (query.trim()) {
        const q = query.toLowerCase();
        const combined = `${item.title} ${item.description}`.toLowerCase();
        if (!combined.includes(q)) return false;
      }

      return true;
    });
  }, [items, selectedCategory, selectedLocation, query]);

  return (
    <main className="min-h-screen">
      <section className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-1">
          Free items from your community
        </h1>
        <p className="text-slate-300 text-sm">
          Share what you don&apos;t need. Find what you do. No money, just
          kindness.
        </p>
      </section>

      {/* Search + filters bar */}
      <section className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search for jacket, books, ladder, food..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Location */}
        <div className="flex gap-2 md:w-72">
          <select
            value={selectedLocation}
            onChange={(e) =>
              setSelectedLocation(e.target.value as LocationFilter)
            }
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === "All" ? "All locations" : loc}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Category chips */}
      <section className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs md:text-sm border transition ${
              selectedCategory === cat
                ? "bg-indigo-500 border-indigo-500 text-white"
                : "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Loading / error states */}
      {loading && (
        <p className="text-slate-300 text-sm mb-4">Loading items…</p>
      )}
      {error && (
        <p className="text-red-400 text-sm mb-4">
          {error} Make sure the backend is running on port 8000.
        </p>
      )}

      {/* Items grid */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-40">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="p-4 flex flex-col gap-2 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold text-base line-clamp-2">
                  {item.title}
                </h2>
                <span className="text-[10px] uppercase tracking-wide bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/40">
                  Free
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-3">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 mt-1">
                <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                  {item.category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                  {item.condition}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>{item.location}</span>
                <span>
                  by <span className="text-slate-200">{item.postedBy}</span> ·{" "}
                  {item.postedAt}
                </span>
              </div>

              <button className="mt-3 text-xs font-semibold bg-indigo-500 hover:bg-indigo-600 transition px-3 py-1.5 rounded-full self-start">
                I&apos;m Interested
              </button>
            </div>
          </article>
        ))}
      </section>

      {!loading && !error && visibleItems.length === 0 && (
        <p className="mt-10 text-center text-slate-400 text-sm">
          No items match your filters yet. Try a different search or category.
        </p>
      )}
    </main>
  );
}
