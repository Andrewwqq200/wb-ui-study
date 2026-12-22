export default function Home() {
  return (
  <div className="space-y-6">
      <section className="flex h-[200px] items-center justify-center rounded-2xl bg-gradient-to-r from-[#a73afd] to-[#cb11ab] text-white md:h-[280px]">
        <p className="text-lg font-medium md:text-2xl">Баннер главной (заглушка)</p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Рекомендуем</h2>
        <p className="text-[#8b8b8b]">
          Здесь будет сетка карточек товаров — следующий этап.
        </p>
      </section>
    </div>
  );
}