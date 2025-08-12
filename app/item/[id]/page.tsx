"use client";
import { useMemo, useState } from "react";
import { ITEMS } from "@/lib/data";
import Badge from "@/components/Badge";
import Price from "@/components/Price";

export default function ItemPage({ params }: { params: { id: string } }) {
  const item = useMemo(()=> ITEMS.find(i => i.id === Number(params.id)), [params.id]);
  const [license, setLicense] = useState<"standard"|"extended">("standard");

  if (!item) return <div className="container py-10">Ассет не найден</div>;

  return (
    <main className="container py-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm aspect-video grid place-items-center text-neutral-500">
          Предпросмотр ассета (демо)
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-semibold">{item.title}</h1>
            <div className="text-sm text-neutral-500">Автор: {item.author} · Тип: {item.type}</div>
          </div>
          <div className="flex flex-wrap gap-2">{item.tags.map(t => <Badge key={t}>{t}</Badge>)}</div>

          <div className="flex items-center gap-3 text-sm">
            <label className={`cursor-pointer rounded-lg border px-3 py-2 ${license==="standard" ? "border-brand bg-blue-50" : "border-neutral-200"}`}>
              <input type="radio" name="license" className="mr-2" checked={license==="standard"} onChange={()=>setLicense("standard")} />
              Стандартная · <Price value={item.priceStandard} />
            </label>
            <label className={`cursor-pointer rounded-lg border px-3 py-2 ${license==="extended" ? "border-brand bg-blue-50" : "border-neutral-200"}`}>
              <input type="radio" name="license" className="mr-2" checked={license==="extended"} onChange={()=>setLicense("extended")} />
              Расширенная · <Price value={item.priceExtended} />
            </label>
          </div>

          <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-blue-700">Добавить в корзину</button>
          <p className="text-sm text-neutral-600">
            После покупки — мгновенная выдача файла и PDF‑лицензии. Предпросмотры защищены водяным знаком.
          </p>
        </div>
      </div>
    </main>
  )
}
