"use client";
import { useMemo, useState } from "react";
import Badge from "@/components/Badge";
import Price from "@/components/Price";
import { ITEMS, CATEGORIES } from "@/lib/data";

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return ITEMS.filter(i =>
      (category === "all" || i.type === category) &&
      (query.trim() === "" || i.title.toLowerCase().includes(query.toLowerCase()))
    );
  }, [query, category]);

  return (
    <main className="container py-8">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Каталог</h1>
        <div className="flex gap-2">
          <input
            className="w-64 rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
            placeholder="Поиск шаблонов..."
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
          />
          <select className="rounded-lg border border-neutral-200 px-3 py-2 text-sm" value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="all">Все категории</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map(it => (
          <a key={it.id} href={`/item/${it.id}`} className="group">
            <div className="relative overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="aspect-video bg-neutral-100" />
              <div className="p-3">
                <div className="mb-1 line-clamp-1 font-semibold">{it.title}</div>
                <div className="mb-2 text-sm text-neutral-500">Автор: {it.author}</div>
                <div className="flex flex-wrap gap-1">{it.tags.map(t => <Badge key={t}>{t}</Badge>)}</div>
                <div className="mt-3 flex items-center justify-between">
                  <Price value={it.priceStandard} />
                  <span className="text-xs text-neutral-500">Стандартная лицензия</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </main>
  )
}
