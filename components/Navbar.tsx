'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from 'lucide-react';
import { useEcosystem } from '@/lib/ecosystem-context';
import { useLanguage } from '@/lib/language-context';
import { useTheme } from '@/lib/theme-context';
import { ASSET_RATES_USD } from '@/lib/data';

export function Navbar() {
  const pathname = usePathname();
  const { authMode, username, loginWithPi, piScore, balances } = useEcosystem();
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const demoTotalUsd =
    balances.PI * ASSET_RATES_USD.PI +
    balances.USDT * ASSET_RATES_USD.USDT +
    balances.BTC * ASSET_RATES_USD.BTC +
    balances.ETH * ASSET_RATES_USD.ETH +
    balances.GOLD * ASSET_RATES_USD.GOLD;

  const navItems = [
    { href: '/', label: t('nav.ecosystem') },
    { href: '/super-intelligence', label: t('nav.superAi') },
    { href: '/hyper-intelligence', label: t('nav.hyperAi') },
    { href: '/autonomous-banking', label: t('nav.banking') },
    { href: '/staking', label: t('nav.staking') },
    { href: '/pirc-protocols', label: t('nav.pirc') },
    { href: '/audit-mainnet', label: t('nav.auditMainnet') },
    { href: '/leaderboard', label: t('nav.leaderboard') },
    { href: '/faq', label: t('nav.faq') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-amber-500/15 bg-[#090B10]/95 backdrop-blur-md">
      <div className="border-b border-white/5 bg-[#0D1017] px-4 sm:px-6 py-1.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-300">
              GENESIS ETERNAL 1-50 UNTOUCHABLE
            </span>
            <span className="font-mono text-gray-400 hidden sm:inline">
              Runtime: Stellar Soroban Rust WASM + Pi Network Testnet (Mainnet Ready)
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span className="text-amber-300">Pi Score: {piScore}/1000</span>
            <span className="text-gray-300">
              Demo Balance: ${demoTotalUsd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 py-3">
        <Link
          href="/"
          className="text-base sm:text-xl font-bold tracking-tight text-amber-400 whitespace-nowrap shrink-0"
        >
          KOSASIH PiRC
        </Link>

        <nav className="hidden lg:flex items-center gap-3 xl:gap-4 text-xs xl:text-sm font-medium min-w-0">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-amber-400 underline underline-offset-8 decoration-amber-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-amber-500/35 bg-[#0D1017] text-amber-300 hover:bg-amber-500/15 transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-lg border border-amber-500/35 bg-[#0D1017] p-0.5 text-[11px] font-mono font-bold"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              aria-label="Switch language to English"
              className={`min-h-[44px] min-w-[38px] rounded-md px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-amber-500 text-black'
                  : 'text-gray-300 hover:text-amber-300'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Switch language to Indonesian"
              className={`min-h-[44px] min-w-[38px] rounded-md px-2.5 py-1 transition-colors ${
                lang === 'id'
                  ? 'bg-amber-500 text-black'
                  : 'text-gray-300 hover:text-amber-300'
              }`}
            >
              ID
            </button>
          </div>

          <button
            onClick={loginWithPi}
            className="min-h-[44px] rounded-lg bg-amber-500 px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {authMode === 'pi' ? `${username} · Pi Auth` : t('btn.launchPi')}
          </button>
        </div>
      </div>
    </header>
  );
}
