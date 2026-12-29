'use client';

import { useNewYear } from '@/lib/useNewYear';

/** Поздравление для команды на дашборде. */
export default function NewYearBanner() {
  if (!useNewYear()) return null;
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#9C1C25] text-[#F8F1E7] p-5 sm:p-8 pr-28 sm:pr-56 mb-8">
      <p className="font-holiday text-3xl sm:text-5xl leading-none">С&nbsp;Новым годом!</p>
      <p className="mt-2 text-base sm:text-lg">Спокойных смен и хорошего кофе в 2027&#8209;м.</p>
      {/* eslint-disable-next-line @next/next/no-img-element -- статичный SVG, оптимизация не нужна */}
      <img src="/ny-tree-red.svg" alt="" className="absolute right-3 sm:right-10 top-3 w-20 sm:w-36 h-auto" />
    </div>
  );
}
