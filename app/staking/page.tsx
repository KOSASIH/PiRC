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

const MAX_DEMO_LOCK_POOL = 1000;
const BASE_PI_SCORE = 842;
const STORAGE_KEY = 'kosasih_pirc_demo_locks_v1';

// Exact demo leaderboard scores above Rank #7 (You = 842)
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
  { months: 3, boost: 10, label: '3 months' },
  { months: 6, boost: 25, label: '6 months' },
  { months: 12, boost: 50, label: '12 months' },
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
  const [locks, setLocks] = useState<DemoLock[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [amountInput, setAmountInput] = useState<string>('250');
  const [selectedMonths, setSelectedMonths] = useState<number>(6);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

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
      return `stays #7 (Rank #6 is ${OTHER_TOP_SCORES[5].score})`;
    }
    const sortedPassed = [...rankProjection.passedRanks].sort((a, b) => b - a);
    const passedLabel = sortedPassed.map((r) => `#${r}`).join(' and ');
    return `passes ${passedLabel} to rank #${rankProjection.rank}`;
  }, [rankProjection]);

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const numeric = Number(amountInput);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setFormError('Enter a valid demo Pi amount greater than 0.');
      return;
    }
    const rounded = Math.floor(numeric);
    if (rounded > MAX_DEMO_LOCK_POOL) {
      setFormError('Not enough demo Pi available.');
      return;
    }
    if (rounded > availableToLock) {
      setFormError('Not enough demo Pi available.');
      return;
    }
    setAmountInput(String(rounded));
    setConfirmOpen(true);
  };

  const handleConfirmDemoLock = () => {
    const amount = Math.floor(Number(amountInput));
    if (!Number.isFinite(amount) || amount <= 0 || amount > availableToLock) {
      setConfirmOpen(false);
      setFormError('Not enough demo Pi available.');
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
    setFormError(null);
    setToast(
      `Demo lock created: ${amount.toLocaleString('en-US')} Pi for ${selectedDuration.months} months (+${selectedDuration.boost} Pi Score simulation boost). No real Pi moved.`
    );
  };

  const handleCancelLock = (id: string) => {
    setLocks((prev) => prev.filter((item) => item.id !== id));
    setToast('Demo lock cancelled. No real Pi was involved.');
  };

  return (
    <div className="space-y-8 pb-6">
      {/* Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>TESTNET ONLY - No Real Pi, No Real Value</span>
        </div>
        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-200">
          SIMULATION ONLY
        </span>
      </section>

      {/* Header + Honesty Rules */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Lock className="w-4 h-4" />
            <span>PiRC Staking Proposal · Reputation Simulation</span>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-amber-300">
            SIMULATION ONLY
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white">
          Lock Pi, Boost Pi Score (Demo)
        </h1>
        <p className="text-sm sm:text-base text-gray-300">
          Simulated staking on testnet. No real Pi moves. No yield. No profit.
        </p>

        <div className="rounded-lg border border-amber-400/35 bg-[#090B10] p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-sm text-gray-200 leading-relaxed">
            Locking in this demo earns no Pi, no interest, and no rewards. It only shows how a Pi Score boost could work under the PiRC staking proposal.
          </p>
        </div>
      </section>

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-200 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs font-mono text-emerald-300 hover:text-white underline underline-offset-4 shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Demo Wallet Card */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">Available to lock (demo)</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
            {availableToLock.toLocaleString('en-US')} Pi
          </div>
          <div className="text-[11px] font-mono text-gray-400">Pool cap: 1,000 Pi</div>
        </div>

        <div className="rounded-xl border border-amber-400/35 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">Currently locked (demo)</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-300">
            {totalLocked.toLocaleString('en-US')} Pi
          </div>
          <div className="text-[11px] font-mono text-gray-400">
            {locks.length} active {locks.length === 1 ? 'lock' : 'locks'}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11151E] p-5 space-y-1">
          <div className="text-xs text-gray-400">Your Pi Score</div>
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-300">
            842/1000
          </div>
          <div className="text-[11px] font-mono text-gray-400">Rank #7 · Demo Pioneer</div>
        </div>
      </section>

      {/* Lock Form + Live Preview */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-6">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">Simulate a Demo Lock</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">
            Select amount and lock duration to preview a reputation-only Pi Score boost.
          </p>
        </div>

        <form onSubmit={handleOpenConfirm} className="space-y-6">
          {/* Amount Chips + Custom Input */}
          <div className="space-y-3">
            <label
              htmlFor="lock-amount-input"
              className="block text-xs font-mono uppercase tracking-wider text-gray-300"
            >
              Amount (max 1,000 Pi demo)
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
                      setFormError(null);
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
                setFormError(null);
              }}
              placeholder="Custom amount (1 - 1,000 Pi)"
              className="w-full sm:max-w-xs min-h-[46px] rounded-lg border border-white/15 bg-[#090B10] px-3.5 text-sm font-mono text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          {/* Duration Choices */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-gray-300">
              Lock Duration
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
                      <span className="text-base font-bold text-white">{opt.label}</span>
                      <Clock
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-amber-300' : 'text-gray-500'
                        }`}
                      />
                    </div>
                    <div className="text-xs font-mono font-semibold text-amber-300">
                      Pi Score boost +{opt.boost}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Boost applies only while locked in this simulation. Maximum Pi Score is 1000. Boost is reputation only, it has no monetary value.
            </p>
          </div>

          {/* Live Preview */}
          <div className="rounded-xl border border-amber-400/40 bg-gradient-to-br from-[#1B1508] via-[#11151E] to-[#090B10] p-5 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
              Live Preview (Simulation)
            </div>
            <p className="text-sm sm:text-base text-white font-medium">
              You lock{' '}
              <strong className="font-mono text-amber-300">
                {validPreviewAmount.toLocaleString('en-US')} Pi
              </strong>{' '}
              for{' '}
              <strong className="font-mono text-amber-300">
                {selectedDuration.months} months
              </strong>
              .
            </p>
            <p className="text-sm text-gray-200 font-mono tabular-nums">
              Pi Score 842 →{' '}
              <strong className="text-emerald-300">{projectedScore}</strong> (842 +{' '}
              {selectedDuration.boost}, capped at 1000).
            </p>
            <p className="text-sm text-gray-200">
              Projected rank on demo leaderboard:{' '}
              <strong className="text-amber-300 font-mono">
                {projectedRankSummary}
              </strong>
              .
            </p>
            <p className="text-xs font-mono text-gray-400 pt-1">
              Reference demo scores: Rank #6 is 855, Rank #5 is 887.
            </p>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/50 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-200"
            >
              {formError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-400">
              Stored locally in your browser · Demo data only
            </span>
            <button
              type="submit"
              className="min-h-[48px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4" />
              <span>Lock in Demo</span>
            </button>
          </div>
        </form>
      </section>

      {/* Active Demo Locks List */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">Active Demo Locks</h2>
          <span className="text-xs font-mono text-gray-400">
            Persisted in localStorage (Demo)
          </span>
        </div>

        {locks.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-8 text-center space-y-2">
            <Lock className="w-6 h-6 text-amber-300 mx-auto" />
            <p className="text-sm sm:text-base text-gray-300">
              No active demo locks yet. Try locking 250 Pi for 6 months.
            </p>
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
                        · {lock.months} months
                      </span>
                      <span className="rounded border border-emerald-400/50 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-mono font-bold text-emerald-300">
                        ACTIVE (DEMO)
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-gray-300">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-300" />
                        Start: {lock.startDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        Unlock: {lock.unlockDate}
                      </span>
                      <span className="text-amber-300 font-semibold">
                        Boost: +{lock.boost} Pi Score
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCancelLock(lock.id)}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Demo Lock</span>
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span>Lock Progress (Demo)</span>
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
            <span>PiRC Staking Proposal</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">Step 1</div>
            <p className="text-sm text-white font-medium">
              Choose amount and duration.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">Step 2</div>
            <p className="text-sm text-white font-medium">
              Pi Score boost applies in the simulation.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold text-amber-300">Step 3</div>
            <p className="text-sm text-white font-medium">
              At unlock, boost ends. Nothing is paid out, because nothing real was locked.
            </p>
          </div>
        </div>

        <p className="text-xs font-mono text-gray-400">
          Mechanics are a PiRC proposal, open for review on GitHub. Not an official Pi feature.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-white/10">
          <Link
            href="/faq"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-gray-200 hover:border-amber-400/50 hover:text-white transition-colors"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Read the FAQ</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            href="/leaderboard"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span>View Leaderboard</span>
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
                  SIMULATION ONLY
                </div>
                <h2
                  id="demo-lock-modal-title"
                  className="text-lg font-bold text-white mt-0.5"
                >
                  Confirm Demo Lock
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Close confirmation modal"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#090B10] text-gray-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#090B10] p-4 text-sm font-mono">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">Amount</span>
                <span className="text-white font-bold">
                  {validPreviewAmount.toLocaleString('en-US')} Pi
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">Duration</span>
                <span className="text-white font-bold">
                  {selectedDuration.months} months
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">Pi Score boost</span>
                <span className="text-amber-300 font-bold">
                  +{selectedDuration.boost} (to {projectedScore}/1000)
                </span>
              </div>
            </div>

            <p className="text-sm text-amber-200 font-medium">
              This is a simulation. No real Pi will move.
            </p>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[44px] rounded-lg border border-white/15 bg-[#090B10] px-4 py-2 text-sm font-semibold text-gray-200 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDemoLock}
                className="min-h-[44px] rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-black hover:bg-amber-400"
              >
                Confirm Demo Lock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
