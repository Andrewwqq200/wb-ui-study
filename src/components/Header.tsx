import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="pt-[10px] pb-4 text-white" style={{background: "linear-gradient(97.26deg,#ed3cca .49%,#df34d2 14.88%,#d02bd9 29.27%,#bf22e1 43.14%,#ae1ae8 57.02%,#9a10f0 70.89%,#8306f7 84.76%,#7c1af8 99.15%),linear-gradient(rgba(0,0,0,.05),rgba(0,0,0,.05))"}}>
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="mb-3 flex h-[20px] items-center">
          <nav className="flex min-w-0 flex-nowrap items-center gap-4 text-[14px] leading-[15px] font-normal text-white antialiased [font-variation-settings:'wght'_550]">
            <button
              type="button"
              className="flex items-center gap-1 whitespace-nowrap pr-3 text-white/60 hover:text-white"
            >
              <Image
                src="/icons/geo.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
              Якутск
            </button>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Wibes
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Отели
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Авиабилеты
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Туры
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Ресейл
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Для бизнеса
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Еаптека
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Работа в RWB
            </Link>
            <Link href="#" className="whitespace-nowrap hover:text-white">
              Ещё
            </Link>
          </nav>
          <div className="ml-auto flex shrink-0 items-center">
            <button type="button" className="hover:text-white">
              RUB
            </button>
          </div>
        </div>
        <div className="flex min-h-[58px] items-center gap-3 md:gap-4">
            {/* Логотип */}
            <Link href="/" className="flex shrink-0 items-center">
            <Image
                src="/logo.svg"
                alt="Wildberries"
                width={140}
                height={32}
                priority
                className="h-8 w-auto"
            />
            </Link>

            {/* Кнопка «Каталог» — как у WB: фиолетовый блок */}
            <button
            type="button"
            className="hidden h-11 shrink-0 items-center gap-2 rounded-xl bg-[#a73afd] px-4 text-sm font-medium text-white hover:bg-[#962fed] sm:flex"
            >
            <span className="text-lg leading-none">☰</span>
            Каталог
            </button>

            {/* Поиск */}
            <div className="flex min-w-0 flex-1 items-center">
            <div className="flex h-11 w-full items-center overflow-hidden rounded-xl bg-[#f3f3f5] pl-4 pr-1">
                <input
                type="search"
                placeholder="Найти на Wildberries"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#8b8b8b]"
                />
                <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#a73afd]"
                aria-label="Поиск"
                >
                🔍
                </button>
            </div>
            </div>

            {/* Правый блок — пока текст вместо иконок */}
            <nav className="hidden items-center gap-4 text-xs text-[#242424] md:flex">
            <Link href="#" className="flex flex-col items-center hover:text-[#a73afd]">
                <span className="text-base">📍</span>
                Адреса
            </Link>
            <Link href="/cart" className="flex flex-col items-center hover:text-[#a73afd]">
                <span className="text-base">🛒</span>
                Корзина
            </Link>
            <Link href="#" className="flex flex-col items-center hover:text-[#a73afd]">
                <span className="text-base">👤</span>
                Войти
            </Link>
            </nav>
        </div>
      </div>
    </header>
  );
}