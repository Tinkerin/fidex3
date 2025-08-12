export default function CheckoutPage() {
  return (
    <main className="container py-8">
      <h1 className="mb-4 text-2xl font-semibold">Чекаут</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 p-6 lg:col-span-2">
          <div className="mb-4 text-sm text-neutral-500">Демо-форма. В реальном проекте здесь будут поля профиля и выбора метода оплаты.</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="rounded-lg border border-neutral-200 px-3 py-2" placeholder="Имя" />
            <input className="rounded-lg border border-neutral-200 px-3 py-2" placeholder="E-mail" />
            <input className="rounded-lg border border-neutral-200 px-3 py-2 sm:col-span-2" placeholder="Адрес (не обяз.)" />
          </div>
          <button className="mt-6 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-blue-700">Оплатить (демо)</button>
        </div>
        <div className="rounded-xl border border-neutral-200 p-6">
          <div className="mb-3 font-semibold">Итого</div>
          <div className="text-sm text-neutral-500">Демо-режим: сумма будет рассчитана после интеграции корзины.</div>
        </div>
      </div>
    </main>
  )
}
