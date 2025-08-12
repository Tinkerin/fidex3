import Badge from "@/components/Badge";
import { CATEGORIES, ITEMS } from "@/lib/data";

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-neutral-100 bg-gradient-to-b from-neutral-50 to-white py-10">
        <div className="container grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="mb-3 text-3xl font-bold leading-tight md:text-5xl">
              Готовые шаблоны для видео, аудио, графики и веба
            </h1>
            <p className="mb-6 text-neutral-600">
              Покупайте лицензии, скачивайте файлы мгновенно. Авторы — загружайте свои работы и зарабатывайте. Комиссия платформы — 7%.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-blue-700" href="/catalog">Исследовать каталог</a>
              <a className="rounded-lg border border-neutral-200 px-4 py-2 hover:bg-neutral-50" href="/dashboard">Стать автором</a>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="absolute inset-0 grid grid-cols-3 gap-2 p-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-video rounded-lg border border-neutral-200 bg-neutral-100" />
                ))}
              </div>
              <div className="absolute bottom-3 left-3 rounded-full bg-brand/90 px-3 py-1 text-sm font-semibold text-white">
                Предпросмотры с водяным знаком
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <h2 className="mb-4 text-xl font-semibold">Популярные категории</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <span key={c.id} className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-sm">{c.name}</span>
          ))}
        </div>
      </section>

      <section className="container pb-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Выбор редакции</h2>
          <div className="flex gap-2">
            <Badge>Комиссия 7%</Badge>
            <Badge>RU & СНГ</Badge>
            <Badge>Мгновенная выдача</Badge>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ITEMS.slice(0,8).map(it => (
            <a key={it.id} href={`/item/${it.id}`} className="group">
              <div className="relative overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="aspect-video bg-neutral-100" />
                <div className="p-3">
                  <div className="mb-1 line-clamp-1 font-semibold">{it.title}</div>
                  <div className="mb-2 text-sm text-neutral-500">Автор: {it.author}</div>
                  <div className="flex flex-wrap gap-1">
                    {it.tags.map(t => <Badge key={t}>{t}</Badge>)}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
