'use client';

import React from 'react';
import Link from 'next/link';
import { HelpCircle, Home, ScrollText } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-amber-500/30 bg-[#11151E] px-6 py-14 sm:p-16 text-center space-y-6 my-6">
      <div className="text-7xl sm:text-8xl font-bold font-mono tabular-nums tracking-tight text-amber-400">
        404
      </div>

      <h1 className="text-xl sm:text-2xl font-bold text-white leading-snug">
        {t('nf.message')}
      </h1>

      <p className="text-xs font-mono text-gray-400">{t('safety.banner')}</p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="min-h-[48px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>{t('nf.home')}</span>
        </Link>
        <Link
          href="/pirc-protocols"
          className="min-h-[48px] inline-flex items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-500/15 px-5 py-2.5 text-sm font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          <ScrollText className="w-4 h-4 shrink-0" />
          <span>{t('nf.protocols')}</span>
        </Link>
        <Link
          href="/faq"
          className="min-h-[48px] inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-gray-200 hover:border-amber-400/50 hover:text-white transition-colors"
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          <span>{t('nf.faq')}</span>
        </Link>
      </div>
    </section>
  );
}
