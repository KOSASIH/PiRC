'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  ShieldCheck,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

const MAX_DEMO_LOCK_POOL = 1000;
const BASE_PI_SCORE = 842;
const STORAGE_KEY = 'kosasih_pirc_demo_locks_v1';

const OTHER_TOP_SCORES = [
  { rank: 1, handle: '@aurora_pi', score: 978 },
  { rank: 2, handle: '@kenji_builds', score: 951 },
  { rank: 3, handle: '@sahara_node', score: 934 },
  { rank: 4, handle: '@lima_pioneer', score: 902 },
  { rank: 5, handle: '@nordic_validator', score: 887 },
  { rank: 6, handle: '@atlas_miner', score: 855 },
];

const AMOUNT_CHIPS = [100, 250, 500];

const DURATION_OPTIONS = [
  { months: 3, boost: 10, key: 'stk.dur3' },
  { months: 6, boost: 25, key: 'stk.dur6' },
  { months: 12, boost: 50, key: 'stk.dur12' },
] as const;

interface DemoLock {
  id: string;
  amount: number;
  months: number;
  boost: number;
  startDate: string;
  unlockDate: string;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function addMonths(date: Date, months: number): Date {
  const next = new Date(date.getTime());
  next.setMonth(next.getMonth() + months);
  return next;
}

function computeProjectedRank(projectedScore: number): {
  rank: number;
  passedRanks: number[];
} {
  const passed = OTHER_TOP_SCORES.filter((entry) => projectedScore > entry.score).map(
    (entry) => entry.rank
  );
  const rank = 7 - passed.length;
  return { rank, passedRanks: passed };
}

export default function StakingPage() {
  const { lang, t } = useLanguage();
  const [locks, setLocks] = useState<DemoLock[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [amountInput, setAmountInput] = useState<string>('250');
  const [selectedMonths, setSelectedMonths] = useState<number>(6);
  const [formErrorKey, setFormErrorKey] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (item): item is DemoLock =>
              item &&
              typeof item.id === 'string' &&
              typeof item.amount === 'number' &&
              typeof item.months === 'number' &&
              typeof item.boost === 'number' &&
              typeof item.startDate === 'string' &&
              typeof item.unlockDate === 'string'
          );
          setLocks(valid);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(locks));
    } catch {
      // Ignore storage write errors
    }
  }, [locks, hydrated]);

  const totalLocked = useMemo(
    () => locks.reduce((sum, item) => sum + item.amount, 0),
    [locks]
  );
  const availableToLock = Math.max(0, MAX_DEMO_LOCK_POOL - totalLocked);

  const selectedDuration =
    DURATION_OPTIONS.find((d) => d.months === selectedMonths) ?? DURATION_OPTIONS[1];

  const parsedAmount = Number(amountInput);
  const validPreviewAmount =
    Number.isFinite(parsedAmount) && parsedAmount > 0 ? Math.floor(parsedAmount) : 0;

  const projectedScore = Math.min(1000, BASE_PI_SCORE + selectedDuration.boost);
  const rankProjection = computeProjectedRank(projectedScore);

  const projectedRankSummary = useMemo(() => {
    if (rankProjection.passedRanks.length === 0) {
      return lang === 'id'
        ? `tetap #7 (Peringkat #6 adalah ${OTHER_TOP_SCORES[5].score})`
        : `stays #7 (Rank #6 is ${OTHER_TOP_SCORES[5].score})`;
    }
    const sortedPassed = [...rankProjection.passedRanks].sort((a, b) => b - a);
    const passedLabel = sortedPassed
      .map((r) => `#${r}`)
      .join(lang === 'id' ? ' dan ' : ' and ');
    return lang === 'id'
      ? `melewati ${passedLabel} ke peringkat #${rankProjection.rank}`
      : `passes ${passedLabel} to rank #${rankProjection.rank}`;
  }, [rankProjection, lang]);

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrorKey(null);
    const numeric = Number(amountInput);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setFormErrorKey('stk.errInvalid');
      return;
    }
    const rounded = Math.floor(numeric);
    if (rounded > MAX_DEMO_LOCK_POOL || rounded > availableToLock) {
      setFormErrorKey('stk.errNotEnough');
      return;
    }
    setAmountInput(String(rounded));
    setConfirmOpen(true);
  };

  const handleConfirmDemoLock = () => {
    const amount = Math.floor(Number(amountInput));
    if (!Number.isFinite(amount) || amount <= 0 || amount > availableToLock) {
      setConfirmOpen(false);
      setFormErrorKey('stk.errNotEnough');
      return;
    }

    const start = new Date();
    const unlock = addMonths(start, selectedDuration.months);
    const newLock: DemoLock = {
      id: `lock-${Date.now()}`,
      amount,
      months: selectedDuration.months,
      boost: selectedDuration.boost,
      startDate: formatDate(start),
      unlockDate: formatDate(unlock),
    };

    setLocks((prev) => [newLock, ...prev]);
    setConfirmOpen(false);
    setFormErrorKey(null);
    setToastMsg(
      `${amount.toLocaleString('en-US')} Pi · ${t(selectedDuration.key)} (+${selectedDuration.boost} Pi Score). ${t('stk.toastCreatedSuffix')}`
    );
  };

  const handleCancelLock = (id: string) => {
    setLocks((prev) => prev.filter((item) => item.id !== id));
    setToastMsg(t('stk.toastCancelled'));
  };

  return (
    <div className="space-y-8 pb-6">
      {/* Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{t('safety.banner')}</span>
        </div>
        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-200">
          {t('badge.simulation')}
        </span>
      </section>

      {/* Header + Honesty Rules */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Lock className="w-4 h-4" />
            <span>{t('stk.eyebrow')}</span>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-amber-300">
            {t('badge.simulation')}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white">
          {t('stk.title')}
        </h1>
        <p className="text-sm sm:text-base text-gray-300">{t('stk.subtitle')}</p>

        <div className="rounded-lg border border-amber-400/35 bg-[#090B10] p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-sm text-gray-200 leading-relaxed">{t('stk.honesty')}</p>
        </div>
      </section>

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-200 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </span>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            className="text-xs font-mono text-emerald-300 hover:text-white underline underline-offset-4 shrink-0"
          >
            {t('btn.dismiss')}
          </button>
        </div>
      )}

      {/* Demo Wallet Card */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">{t('stk.availableLabel')}</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
            {availableToLock.toLocaleString('en-US')} Pi
          </div>
          <div className="text-[11px] font-mono text-gray-400">{t('stk.poolCap')}</div>
        </div>

        <div className="rounded-xl border border-amber-400/35 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">{t('stk.lockedLabel')}</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-300">
            {totalLocked.toLocaleString('en-US')} Pi
          </div>
          <div className="text-[11px] font-mono text-gray-400">
            {locks.length}{' '}
            {locks.length === 1 ? t('stk.activeLockSingle') : t('stk.activeLocksCount')}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">{t('stk.scoreLabel')}</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-300">
            842/1000
          </div>
          <div className="text-[11px] font-mono text-gray-400">{t('stk.scoreSub')}</div>
        </div>
      </section>

      {/* Lock Form + Live Preview */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-6">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('stk.formTitle')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('stk.formSub')}</p>
        </div>

        <form onSubmit={handleOpenConfirm} className="space-y-6">
          {/* Amount Chips + Custom Input */}
          <div className="space-y-3">
            <label
              htmlFor="lock-amount-input"
              className="block text-xs font-mono uppercase tracking-wider text-gray-300"
            >
              {t('stk.amountLabel')}
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              {AMOUNT_CHIPS.map((chip) => {
                const isSelected = validPreviewAmount === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setAmountInput(String(chip));
                      setFormErrorKey(null);
                    }}
                    className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-mono font-semibold whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500 text-black'
                        : 'border-white/15 bg-[#090B10] text-gray-200 hover:border-amber-400/50 hover:text-white'
                    }`}
                  >
                    {chip} Pi
                  </button>
                );
              })}
            </div>
            <input
              id="lock-amount-input"
              type="number"
              min={1}
              max={1000}
              step={1}
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                setFormErrorKey(null);
              }}
              placeholder={t('stk.customPlaceholder')}
              className="w-full sm:max-w-xs min-h-[46px] rounded-lg border border-white/15 bg-[#090B10] px-3.5 text-sm font-mono text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          {/* Duration Choices */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-gray-300">
              {t('stk.durationLabel')}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DURATION_OPTIONS.map((opt) => {
                const active = selectedMonths === opt.months;
                return (
                  <button
                    key={opt.months}
                    type="button"
                    onClick={() => setSelectedMonths(opt.months)}
                    className={`min-h-[84px] rounded-xl border p-4 text-left transition-colors space-y-1 ${
                      active
                        ? 'border-amber-400 bg-amber-500/15'
                        : 'border-white/10 bg-[#090B10] hover:border-amber-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold text-white">{t(opt.key)}</span>
                      <Clock
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-amber-300' : 'text-gray-500'
                        }`}
                      />
                    </div>
                    <div className="text-xs font-mono font-semibold text-amber-300">
                      {t('stk.boostPrefix')}
                      {opt.boost}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">{t('stk.boostRules')}</p>
          </div>

          {/* Live Preview */}
          <div className="rounded-xl border border-amber-400/40 bg-gradient-to-br from-[#1B1508] via-[#11151E] to-[#090B10] p-5 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
              {t('stk.previewTitle')}
            </div>
            <p className="text-sm sm:text-base text-white font-medium">
              {t('stk.previewYouLock')}{' '}
              <strong className="font-mono text-amber-300">
                {validPreviewAmount.toLocaleString('en-US')} Pi
              </strong>{' '}
              {t('stk.previewFor')}{' '}
              <strong className="font-mono text-amber-300">
                {selectedDuration.months} {t('stk.previewMonths')}
              </strong>
              .
            </p>
            <p className="text-sm text-gray-200 font-mono tabular-nums">
              Pi Score 842 →{' '}
              <strong className="text-emerald-300">{projectedScore}</strong> (842 +{' '}
              {selectedDuration.boost}, max 1000).
            </p>
            <p className="text-sm text-gray-200">
              {t('stk.previewRankLabel')}{' '}
              <strong className="text-amber-300 font-mono">
                {projectedRankSummary}
              </strong>
              .
            </p>
            <p className="text-xs font-mono text-gray-400 pt-1">{t('stk.previewRef')}</p>
          </div>

          {formErrorKey && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/50 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-200"
            >
              {t(formErrorKey)}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-400">{t('stk.storageHint')}</span>
            <button
              type="submit"
              className="min-h-[48px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4" />
              <span>{t('stk.lockButton')}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Active Demo Locks List */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('stk.activeTitle')}</h2>
          <span className="text-xs font-mono text-gray-400">{t('stk.activeSub')}</span>
        </div>

        {locks.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-8 text-center space-y-2">
            <Lock className="w-6 h-6 text-amber-300 mx-auto" />
            <p className="text-sm sm:text-base text-gray-300">{t('stk.empty')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {locks.map((lock) => (
              <div
                key={lock.id}
                className="rounded-xl border border-amber-400/35 bg-[#090B10] p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-bold font-mono tabular-nums text-white">
                        {lock.amount.toLocaleString('en-US')} Pi
                      </span>
                      <span className="text-xs font-mono text-gray-400">
                        · {lock.months} {t('stk.previewMonths')}
                      </span>
                      <span className="rounded border border-emerald-400/50 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-mono font-bold text-emerald-300">
                        {t('stk.statusBadge')}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-gray-300">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-300" />
                        {t('stk.startLabel')} {lock.startDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {t('stk.unlockLabel')} {lock.unlockDate}
                      </span>
                      <span className="text-amber-300 font-semibold">
                        {t('stk.boostLabel')} +{lock.boost} Pi Score
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCancelLock(lock.id)}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t('stk.cancelLock')}</span>
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span>{t('stk.progressLabel')}</span>
                    <span>0%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-0 rounded-full bg-amber-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <BookOpen className="w-4 h-4" />
            <span>{t('stk.eyebrow')}</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">{t('stk.howTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">1</div>
            <p className="text-sm text-white font-medium">{t('stk.step1')}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">2</div>
            <p className="text-sm text-white font-medium">{t('stk.step2')}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">3</div>
            <p className="text-sm text-white font-medium">{t('stk.step3')}</p>
          </div>
        </div>

        <p className="text-xs font-mono text-gray-400">{t('stk.howNote')}</p>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-white/10">
          <Link
            href="/faq"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-gray-200 hover:border-amber-400/50 hover:text-white transition-colors"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{t('stk.readFaq')}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            href="/leaderboard"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span>{t('stk.viewLeaderboard')}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-lock-modal-title"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-amber-400/50 bg-[#11151E] p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <div className="text-[11px] font-mono text-amber-300">
                  {t('badge.simulation')}
                </div>
                <h2
                  id="demo-lock-modal-title"
                  className="text-lg font-bold text-white mt-0.5"
                >
                  {t('stk.modalTitle')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label={t('btn.close')}
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#090B10] text-gray-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#090B10] p-4 text-sm font-mono">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('stk.modalAmount')}</span>
                <span className="text-white font-bold">
                  {validPreviewAmount.toLocaleString('en-US')} Pi
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('stk.modalDuration')}</span>
                <span className="text-white font-bold">
                  {t(selectedDuration.key)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('stk.modalBoost')}</span>
                <span className="text-amber-300 font-bold">
                  +{selectedDuration.boost} ({projectedScore}/1000)
                </span>
              </div>
            </div>

            <p className="text-sm text-amber-200 font-medium">{t('stk.simNotice')}</p>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[44px] rounded-lg border border-white/15 bg-[#090B10] px-4 py-2 text-sm font-semibold text-gray-200 hover:text-white"
              >
                {t('btn.cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmDemoLock}
                className="min-h-[44px] rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-black hover:bg-amber-400"
              >
                {t('stk.modalTitle')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
