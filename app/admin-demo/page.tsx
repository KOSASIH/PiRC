'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Eye,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  Lock,
  Palette,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTheme } from '@/lib/theme-context';

const STAKING_STORAGE_KEY = 'kosasih_pirc_demo_locks_v1';

interface StoredDemoLock {
  id: string;
  amount: number;
  months: number;
  boost: number;
  startDate: string;
  unlockDate: string;
}

const PUBLIC_ROUTES: Array<{ path: string; sectionEn: string; sectionId: string }> = [
  { path: '/', sectionEn: 'Home / Landing', sectionId: 'Beranda' },
  { path: '/wallet', sectionEn: 'Demo Wallet', sectionId: 'Dompet Demo' },
  { path: '/rwa', sectionEn: 'RWA Marketplace', sectionId: 'Pasar RWA' },
  { path: '/profile', sectionEn: 'Pioneer Profile', sectionId: 'Profil Pioneer' },
  { path: '/ai', sectionEn: 'Ask PiRC AI (Demo)', sectionId: 'Tanya PiRC AI (Demo)' },
  { path: '/pirc-protocols', sectionEn: 'PiRC 1-50 Protocols', sectionId: 'Protokol PiRC 1-50' },
  { path: '/audit', sectionEn: 'Audit & Mainnet Readiness', sectionId: 'Audit & Kesiapan Mainnet' },
  { path: '/whitepaper', sectionEn: 'Whitepaper v1.0', sectionId: 'Whitepaper v1.0' },
  { path: '/faq', sectionEn: 'FAQ & Contact', sectionId: 'FAQ & Kontak' },
  { path: '/leaderboard', sectionEn: 'Pi Score Leaderboard', sectionId: 'Peringkat Pi Score' },
  { path: '/staking', sectionEn: 'Staking Simulation', sectionId: 'Simulasi Staking' },
];

const FICTIONAL_BARS: Array<{
  dayEn: string;
  dayId: string;
  value: number;
  heightClass: string;
}> = [
  { dayEn: 'Mon', dayId: 'Sen', value: 248, heightClass: 'h-[48%]' },
  { dayEn: 'Tue', dayId: 'Sel', value: 312, heightClass: 'h-[61%]' },
  { dayEn: 'Wed', dayId: 'Rab', value: 289, heightClass: 'h-[56%]' },
  { dayEn: 'Thu', dayId: 'Kam', value: 394, heightClass: 'h-[77%]' },
  { dayEn: 'Fri', dayId: 'Jum', value: 342, heightClass: 'h-[67%]' },
  { dayEn: 'Sat', dayId: 'Sab', value: 451, heightClass: 'h-[88%]' },
  { dayEn: 'Sun', dayId: 'Min', value: 510, heightClass: 'h-[100%]' },
];

const PATCH_TIMELINE: Array<{
  version: string;
  labelKey: string;
  status: 'DONE' | 'NEXT';
}> = [
  { version: 'v1.08', labelKey: 'adm.patch108', status: 'DONE' },
  { version: 'v1.09', labelKey: 'adm.patch109', status: 'DONE' },
  { version: 'v1.10', labelKey: 'adm.patch110', status: 'DONE' },
  { version: 'v1.11', labelKey: 'adm.patch111', status: 'DONE' },
  { version: 'v1.12', labelKey: 'adm.patch112', status: 'DONE' },
  { version: 'v1.13', labelKey: 'adm.patch113', status: 'DONE' },
  { version: 'v1.14', labelKey: 'adm.patch114', status: 'DONE' },
  { version: 'v1.15', labelKey: 'adm.patch115', status: 'DONE' },
];

const READINESS_ITEMS: Array<{ labelKey: string; done: boolean }> = [
  { labelKey: 'adm.chk1', done: true },
  { labelKey: 'adm.chk2', done: true },
  { labelKey: 'adm.chk3', done: true },
  { labelKey: 'adm.chk4', done: true },
  { labelKey: 'adm.chk5', done: true },
  { labelKey: 'adm.chk6', done: false },
  { labelKey: 'adm.chk7', done: false },
  { labelKey: 'adm.chk8', done: false },
];

export default function AdminDemoPage() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [locksCount, setLocksCount] = useState(0);
  const [lockedPiTotal, setLockedPiTotal] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STAKING_STORAGE_KEY);
      if (!saved) {
        setLocksCount(0);
        setLockedPiTotal(0);
        return;
      }
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (item): item is StoredDemoLock =>
            item && typeof item.id === 'string' && typeof item.amount === 'number'
        );
        setLocksCount(valid.length);
        setLockedPiTotal(valid.reduce((sum, item) => sum + item.amount, 0));
      }
    } catch {
      setLocksCount(0);
      setLockedPiTotal(0);
    }
  }, []);

  const systemCards = [
    {
      label: t('adm.statusProtocols'),
      value: t('adm.statusProtocolsVal'),
      icon: Lock,
      accent: 'text-amber-300',
    },
    {
      label: t('adm.statusBuild'),
      value: t('adm.statusBuildVal'),
      icon: ShieldCheck,
      accent: 'text-emerald-300',
    },
    {
      label: t('adm.statusAudit'),
      value: t('adm.statusAuditVal'),
      icon: CheckCircle2,
      accent: 'text-emerald-300',
    },
    {
      label: t('adm.statusNetwork'),
      value: t('adm.statusNetworkVal'),
      icon: Activity,
      accent: 'text-amber-300',
    },
    {
      label: t('adm.statusLanguages'),
      value: t('adm.statusLanguagesVal'),
      icon: Globe,
      accent: 'text-white',
    },
    {
      label: t('adm.statusThemes'),
      value: t('adm.statusThemesVal'),
      icon: Palette,
      accent: 'text-white',
    },
  ];

  const fictionalMetrics = [
    { label: t('adm.metricPioneers'), value: '1,248' },
    { label: t('adm.metricTxToday'), value: '386' },
    { label: t('adm.metricLocked'), value: '12,450 Pi' },
    { label: t('adm.metricAvgScore'), value: '764' },
    { label: t('adm.metricFaqViews'), value: '2,913' },
    { label: t('adm.metricWpViews'), value: '1,764' },
  ];

  return (
    <div className="space-y-8 pb-6 overflow-x-hidden">
      {/* Safety Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{t('safety.banner')}</span>
        </div>
        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-200">
          {t('adm.badge')}
        </span>
      </section>

      {/* Hero Header */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Eye className="w-4 h-4 shrink-0" />
            <span>{t('adm.eyebrow')}</span>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-mono font-bold text-amber-300">
            {t('adm.badge')}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white">{t('adm.title')}</h1>

        <div className="rounded-lg border border-amber-400/35 bg-[#090B10] p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm text-gray-200 leading-relaxed">{t('adm.notice')}</p>
            <p className="text-xs font-mono text-gray-400">{t('adm.noLoginNote')}</p>
          </div>
        </div>
      </section>

      {/* Section 1: System Status */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('adm.sec1Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec1Sub')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-xl border border-white/10 bg-[#090B10] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-gray-400">
                  <span>{card.label}</span>
                  <Icon className="w-4 h-4 text-amber-300 shrink-0" />
                </div>
                <div className={`text-sm sm:text-base font-bold font-mono ${card.accent}`}>
                  {card.value}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Route Health */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h2 className="text-xl font-bold text-white">{t('adm.sec2Title')}</h2>
            <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec2Sub')}</p>
          </div>
          <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-300">
            11 / 11
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-lg border border-white/10 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#090B10] text-xs font-mono uppercase text-gray-400 border-b border-white/10">
              <tr>
                <th className="py-3 px-4">{t('adm.colRoute')}</th>
                <th className="py-3 px-4">{t('adm.colLabel')}</th>
                <th className="py-3 px-4 text-right">{t('adm.colStatus')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {PUBLIC_ROUTES.map((route) => (
                <tr key={route.path} className="bg-[#11151E]">
                  <td className="py-3 px-4 font-mono text-amber-300">
                    <Link
                      href={route.path}
                      className="hover:underline underline-offset-4 break-all"
                    >
                      {route.path}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-gray-200">
                    {lang === 'id' ? route.sectionId : route.sectionEn}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-emerald-300 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {t('adm.routeOk')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="sm:hidden space-y-2.5">
          {PUBLIC_ROUTES.map((route) => (
            <div
              key={route.path}
              className="rounded-lg border border-white/10 bg-[#090B10] p-3.5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={route.path}
                  className="font-mono text-sm font-semibold text-amber-300 underline underline-offset-4 break-all"
                >
                  {route.path}
                </Link>
                <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-mono font-semibold text-emerald-300 whitespace-nowrap shrink-0">
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  200 OK
                </span>
              </div>
              <div className="text-xs text-gray-300">
                {lang === 'id' ? route.sectionId : route.sectionEn} · {t('adm.routeOk')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Fictional Demo Metrics + CSS 7-Day Bar Chart */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h2 className="text-xl font-bold text-white">{t('adm.sec3Title')}</h2>
            <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec3Sub')}</p>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-300">
            {t('badge.fictional')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fictionalMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/10 bg-[#090B10] p-4 space-y-1.5"
            >
              <div className="text-xs text-gray-400">{m.label}</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-white">
                {m.value}
              </div>
              <div className="text-[10px] font-mono text-amber-300">
                {t('badge.fictional')}
              </div>
            </div>
          ))}
        </div>

        {/* CSS-Only 7-Day Bar Chart */}
        <div className="rounded-xl border border-white/10 bg-[#090B10] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
              <BarChart3 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{t('adm.chartTitle')}</span>
            </div>
            <span className="text-[11px] font-mono text-amber-300">
              {t('adm.chartLabel')}
            </span>
          </div>

          <div
            className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 pt-4 border-b border-white/10 pb-2"
            role="img"
            aria-label={t('adm.chartLabel')}
          >
            {FICTIONAL_BARS.map((bar) => (
              <div
                key={bar.dayEn}
                className="flex flex-col items-center justify-end h-full gap-1.5 min-w-0"
              >
                <span className="text-[10px] font-mono tabular-nums text-gray-400">
                  {bar.value}
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full ${bar.heightClass} rounded-t-md bg-amber-500`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 text-center">
            {FICTIONAL_BARS.map((bar) => (
              <span
                key={`lbl-${bar.dayEn}`}
                className="text-[11px] font-mono text-gray-400 truncate"
              >
                {lang === 'id' ? bar.dayId : bar.dayEn}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Your Demo Activity (localStorage read-only) */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h2 className="text-xl font-bold text-white">{t('adm.sec4Title')}</h2>
            <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec4Sub')}</p>
          </div>
          <HardDrive className="w-5 h-5 text-amber-300 shrink-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#090B10] p-4 space-y-1">
            <div className="text-xs text-gray-400">{t('adm.yourScore')}</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-emerald-300">
              842/1000
            </div>
            <div className="text-xs font-mono text-amber-300">{t('adm.yourRank')}</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#090B10] p-4 space-y-1">
            <div className="text-xs text-gray-400">{t('adm.yourLocks')}</div>
            {locksCount === 0 ? (
              <p className="text-sm font-medium text-gray-200 pt-1">
                {t('adm.yourLocksEmpty')}
              </p>
            ) : (
              <>
                <div className="text-2xl font-bold font-mono tabular-nums text-amber-300">
                  {lockedPiTotal.toLocaleString('en-US')} Pi
                </div>
                <div className="text-xs font-mono text-gray-400">
                  {locksCount}{' '}
                  {locksCount === 1 ? t('adm.yourLockSingle') : t('adm.yourLockPlural')} ·{' '}
                  {t('adm.yourLocksSummary')} {lockedPiTotal.toLocaleString('en-US')} Pi
                </div>
              </>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#090B10] p-4 space-y-2">
            <div className="text-xs text-gray-400">{t('adm.yourPrefs')}</div>
            <div className="space-y-1 text-sm font-mono">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('adm.prefLang')}</span>
                <span className="text-white font-bold">{lang.toUpperCase()}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('adm.prefTheme')}</span>
                <span className="text-white font-bold">
                  {theme === 'light' ? t('adm.themeLight') : t('adm.themeDark')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs font-mono text-gray-400">{t('adm.localOnlyNote')}</p>
      </section>

      {/* Section 5: Patch History Timeline */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h2 className="text-xl font-bold text-white">{t('adm.sec5Title')}</h2>
            <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec5Sub')}</p>
          </div>
          <GitCommitHorizontal className="w-5 h-5 text-amber-300 shrink-0" />
        </div>

        <ol className="space-y-2.5">
          {PATCH_TIMELINE.map((item) => {
            const isNext = item.status === 'NEXT';
            return (
              <li
                key={item.version}
                className={`rounded-lg border p-3.5 flex flex-wrap items-center justify-between gap-2 ${
                  isNext
                    ? 'border-amber-400/45 bg-amber-500/10'
                    : 'border-white/10 bg-[#090B10]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold text-amber-300 shrink-0">
                    {item.version}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {t(item.labelKey)}
                  </span>
                </div>
                {isNext ? (
                  <span className="inline-flex items-center gap-1 rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-300 shrink-0">
                    <Clock className="w-3 h-3 shrink-0" />
                    {t('adm.badgeNext')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-300 shrink-0">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    {t('adm.badgeDone')}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="rounded-lg border border-amber-400/35 bg-[#090B10] px-4 py-3 text-xs sm:text-sm font-mono font-medium text-amber-300">
          {t('adm.patchCompleteLine')}
        </div>
      </section>

      {/* Section 6: Readiness Checklist */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('adm.sec6Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('adm.sec6Sub')}</p>
        </div>

        <ul className="space-y-2.5">
          {READINESS_ITEMS.map((item) => (
            <li
              key={item.labelKey}
              className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
            >
              <span className="text-sm font-medium text-gray-200">
                {t(item.labelKey)}
              </span>
              {item.done ? (
                <span className="inline-flex items-center gap-1 rounded border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {t('adm.badgeDone')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded border border-red-500/45 bg-red-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-red-300 shrink-0">
                  <XCircle className="w-3.5 h-3.5 shrink-0" />
                  {t('adm.badgeNotYet')}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
