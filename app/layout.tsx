import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "ArtyHub — Маркетплейс цифровых шаблонов",
  description: "Покупайте и продавайте шаблоны для видео, аудио, графики, фото, шрифтов и веба.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-white text-neutral-900">
        <div className="border-b border-neutral-200 bg-white/70 backdrop-blur">
          <header className="container flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-sm">
                <div className="h-4 w-4 -rotate-12 rounded-sm bg-brand" />
              </div>
              <span className="text-xl font-bold tracking-tight">ArtyHub</span>
              <span className="hidden text-sm text-neutral-500 sm:inline">Маркетплейс цифровых шаблонов</span>
            </div>
            <nav className="flex items-center gap-4 text-sm">
              <a className="hover:text-neutral-700" href="/">Главная</a>
              <a className="hover:text-neutral-700" href="/catalog">Каталог</a>
              <a className="hover:text-neutral-700" href="/cart">Корзина</a>
              <a className="hover:text-neutral-700" href="/checkout">Чекаут</a>
            </nav>
          </header>
        </div>
        {children}
        <footer className="border-t border-neutral-200 py-8 text-sm text-neutral-500 mt-10">
          <div className="container flex flex-col justify-between gap-4 sm:flex-row">
            <div>© {new Date().getFullYear()} ArtyHub. Все права защищены.</div>
            <div className="flex gap-4">
              <a className="hover:text-neutral-700" href="#">Лицензии</a>
              <a className="hover:text-neutral-700" href="#">Политика конфиденциальности</a>
              <a className="hover:text-neutral-700" href="#">Пользовательское соглашение</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
