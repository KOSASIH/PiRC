'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  HelpCircle,
  Medal,
  Search,
  Trophy,
} from 'lucide-react';

type TierFilter = 'All' | 'Excellent' | 'Good';

interface DemoPioneer {
  rank: number;
  handle: string;
  country: string;
  flag: string;
  score: number;
  tier: 'Excellent' | 'Good';
  initials: string;
  isYou?: boolean;
}

const DEMO_PIONEERS: DemoPioneer[] = [
  { rank: 1, handle: '@aurora_pi', country: 'Norway', flag: '🇳🇴', score: 978, tier: 'Excellent', initials: 'AP' },
  { rank: 2, handle: '@kenji_builds', country: 'Japan', flag: '🇯🇵', score: 951, tier: 'Excellent', initials: 'KB' },
  { rank: 3, handle: '@sahara_node', country: 'Egypt', flag: '🇪🇬', score: 934, tier: 'Excellent', initials: 'SN' },
  { rank: 4, handle: '@lima_pioneer', country: 'Peru', flag: '🇵🇪', score: 902, tier: 'Excellent', initials: 'LP' },
  { rank: 5, handle: '@nordic_validator', country: 'Iceland', flag: '🇮🇸', score: 887, tier: 'Excellent', initials: 'NV' },
  { rank: 6, handle: '@atlas_miner', country: 'Morocco', flag: '🇲🇦', score: 855, tier: 'Excellent', initials: 'AM' },
  { rank: 7, handle: 'You (Demo Pioneer)', country: 'Your Region', flag: '🌐', score: 842, tier: 'Excellent', initials: 'YP', isYou: true },
  { rank: 8, handle: '@baltic_pi', country: 'Estonia', flag: '🇪🇪', score: 798, tier: 'Good', initials: 'BP' },
  { rank: 9, handle: '@andes_wallet', country: 'Chile', flag: '🇨🇱', score: 764, tier: 'Good', initials: 'AW' },
  { rank: 10, handle: '@savanna_pi', country: 'Kenya', flag: '🇰🇪', score: 731, tier: 'Good', initials: 'SP' },
];

const TIER_FILTERS: TierFilter[] = ['All', 'Excellent', 'Good'];

const SCORE_WEIGHTS = [
  { label: 'Transaction History', weight: '30%' },
  { label: 'Staking History', weight: '25%' },
  { label: 'Loan Repayment', weight: '25%' },
  { label: 'Community Contribution', weight: '20%' },
];

function TierBadge({ tier }: { tier: 'Excellent' | 'Good' }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-mono font-semibold whitespace-nowrap ${
        tier === 'Excellent'
          ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
          : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
      }`}
    >
      {tier}
    </span>
  );
}

export default function LeaderboardPage() {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<TierFilter>('All');

  const topThree = DEMO_PIONEERS.slice(0, 3);
  const rank1 = topThree[0];
  const rank2 = topThree[1];
  const rank3 = topThree[2];

  const filteredPioneers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_PIONEERS.filter((p) => {
      if (tierFilter !== 'All' && p.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        p.handle.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q)
      );
    });
  }, [query, tierFilter]);

  const youEntry = DEMO_PIONEERS[6];
  const rankSixEntry = DEMO_PIONEERS[5];
  const pointsToPass = rankSixEntry.score - youEntry.score; // 13
  const progressPct = Math.round((youEntry.score / rankSixEntry.score) * 100);

  return (
    <div className="space-y-8 pb-6">
      {/* Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>TESTNET ONLY - No Real Pi, No Real Value</span>
        </div>
        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-200">
          FICTIONAL DEMO DATA
        </span>
      </section>

      {/* Page Header */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Trophy className="w-4 h-4" />
            <span>PiRC Identity Standard · Simulated Ranking</span>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-amber-300">
            FICTIONAL DEMO DATA
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-white">
          Pi Score Leaderboard
        </h1>
        <p className="text-sm sm:text-base text-gray-300">
          Demo ranking of fictional Pioneers. Testnet only, no rewards, no monetary value.
        </p>
      </section>

      {/* Your Position Card */}
      <section className="rounded-xl border border-amber-400/50 bg-gradient-to-br from-[#1B1508] via-[#11151E] to-[#090B10] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-amber-500 px-2 py-0.5 text-[11px] font-mono font-bold text-black">
                YOU
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                You (Demo Pioneer)
              </h2>
              <TierBadge tier="Excellent" />
            </div>
            <div className="text-sm text-gray-300">
              Rank <strong className="text-white">#7</strong> of 10 demo Pioneers · Tier:{' '}
              <strong className="text-amber-300">Excellent (801-1000)</strong>
            </div>
            <p className="text-xs font-mono text-gray-400">
              Your score is simulated in this testnet demo.
            </p>
          </div>

          <div className="rounded-lg border border-amber-400/35 bg-[#090B10] px-5 py-3 text-left sm:text-right shrink-0">
            <div className="text-xs font-mono text-gray-400">Pi Score</div>
            <div className="text-3xl font-bold font-mono tabular-nums text-amber-300">
              842/1000
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-amber-200 font-semibold">
              {pointsToPass} points to pass Rank #6
            </span>
            <span className="text-gray-400 tabular-nums">
              842 / 855
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="pt-1">
          <Link
            href="/staking"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            <span>Boost your score in the staking demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Top 3 Podium */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white">Top 3 Podium</h2>
          <span className="text-xs font-mono text-gray-400">Fictional Demo Entries</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          {/* Rank 2 - Silver (left on desktop) */}
          <div className="md:order-1 md:min-h-[205px] rounded-xl border border-slate-300/35 bg-[#11151E] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-mono font-bold text-slate-200">
                <Medal className="w-5 h-5 text-slate-300" />
                Rank #2
              </span>
              <TierBadge tier={rank2.tier} />
            </div>
            <div className="space-y-1">
              <div className="text-lg font-bold text-white break-words">
                {rank2.flag} {rank2.handle}
              </div>
              <div className="text-xs text-gray-400">{rank2.country}</div>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums text-amber-300">
              {rank2.score}
              <span className="text-xs text-gray-400 font-normal"> / 1000</span>
            </div>
          </div>

          {/* Rank 1 - Gold (middle and taller on desktop) */}
          <div className="order-first md:order-2 md:min-h-[245px] rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#231A09] via-[#15151E] to-[#11151E] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-mono font-bold text-amber-300">
                <Medal className="w-6 h-6 text-amber-400" />
                Rank #1
              </span>
              <TierBadge tier={rank1.tier} />
            </div>
            <div className="space-y-1">
              <div className="text-xl font-bold text-white break-words">
                {rank1.flag} {rank1.handle}
              </div>
              <div className="text-xs text-gray-300">{rank1.country}</div>
            </div>
            <div className="text-3xl font-bold font-mono tabular-nums text-amber-300">
              {rank1.score}
              <span className="text-xs text-gray-400 font-normal"> / 1000</span>
            </div>
          </div>

          {/* Rank 3 - Bronze (right on desktop) */}
          <div className="md:order-3 md:min-h-[190px] rounded-xl border border-amber-700/50 bg-[#11151E] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-mono font-bold text-amber-600">
                <Medal className="w-5 h-5 text-amber-600" />
                Rank #3
              </span>
              <TierBadge tier={rank3.tier} />
            </div>
            <div className="space-y-1">
              <div className="text-lg font-bold text-white break-words">
                {rank3.flag} {rank3.handle}
              </div>
              <div className="text-xs text-gray-400">{rank3.country}</div>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums text-amber-300">
              {rank3.score}
              <span className="text-xs text-gray-400 font-normal"> / 1000</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Full Ranking Table (Stacked Mobile Friendly) */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-0.5">
            <h2 className="text-xl font-bold text-white">Full Rankings (1–10)</h2>
            <p className="text-xs font-mono text-gray-400">
              FICTIONAL DEMO DATA · No rewards, no airdrops, no monetary value
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search handle or country..."
                aria-label="Search demo Pioneers by handle or country"
                className="w-full min-h-[42px] rounded-lg border border-white/15 bg-[#090B10] pl-9 pr-3 text-sm text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              {TIER_FILTERS.map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTierFilter(tf)}
                  className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    tierFilter === tf
                      ? 'border-amber-400 bg-amber-500 text-black'
                      : 'border-white/10 bg-[#090B10] text-gray-300 hover:border-amber-400/40 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Column Labels */}
        <div className="hidden md:grid md:grid-cols-12 gap-3 px-4 text-[11px] font-mono uppercase tracking-wider text-gray-400">
          <div className="col-span-1">Rank</div>
          <div className="col-span-4">Pioneer</div>
          <div className="col-span-2">Country</div>
          <div className="col-span-2">Tier</div>
          <div className="col-span-3 text-right">Pi Score / 1000</div>
        </div>

        {filteredPioneers.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-8 text-center text-sm text-gray-300">
            No demo Pioneer matches. Try another keyword.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredPioneers.map((p) => {
              const widthPct = Math.max(0, Math.min(100, (p.score / 1000) * 100));
              return (
                <div
                  key={p.rank}
                  className={`rounded-lg border p-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:items-center transition-colors ${
                    p.isYou
                      ? 'border-amber-400 bg-amber-500/10'
                      : 'border-white/10 bg-[#090B10] hover:border-white/25'
                  }`}
                >
                  {/* Rank + Avatar + Handle */}
                  <div className="md:col-span-5 flex items-center gap-3 min-w-0">
                    <span
                      className={`w-7 font-mono text-sm font-bold tabular-nums shrink-0 ${
                        p.isYou ? 'text-amber-300' : 'text-gray-300'
                      }`}
                    >
                      #{p.rank}
                    </span>
                    <div
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 border ${
                        p.isYou
                          ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                          : p.tier === 'Excellent'
                            ? 'border-amber-400/40 bg-amber-500/10 text-amber-300'
                            : 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                      }`}
                    >
                      {p.initials}
                    </div>
                    <div className="min-w-0 flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white text-sm truncate">
                        {p.handle}
                      </span>
                      {p.isYou && (
                        <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-mono font-bold text-black shrink-0">
                          YOU
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Country */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-2 text-xs sm:text-sm text-gray-300">
                    <span className="md:hidden text-xs font-mono text-gray-500">Country</span>
                    <span className="truncate">
                      {p.flag} {p.country}
                    </span>
                  </div>

                  {/* Tier */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-2">
                    <span className="md:hidden text-xs font-mono text-gray-500">Tier</span>
                    <TierBadge tier={p.tier} />
                  </div>

                  {/* Score + Relative Bar */}
                  <div className="md:col-span-3 space-y-1.5">
                    <div className="flex items-center justify-between md:justify-end gap-2 font-mono tabular-nums">
                      <span className="md:hidden text-xs text-gray-500">Score</span>
                      <span className="text-sm font-bold text-white">
                        {p.score}
                        <span className="text-xs text-gray-400 font-normal"> / 1000</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          p.tier === 'Excellent' ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* How Pi Score Works */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Award className="w-4 h-4" />
            <span>PiRC Identity Standard Proposal</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">How Pi Score Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SCORE_WEIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5"
            >
              <div className="text-2xl font-bold font-mono tabular-nums text-amber-300">
                {item.weight}
              </div>
              <div className="text-sm font-semibold text-white">{item.label}</div>
            </div>
          ))}
        </div>

        <p className="text-xs font-mono text-gray-400">
          Weights are a PiRC proposal, open for review on GitHub. Not an official Pi metric.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-white/10">
          <Link
            href="/faq"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>How is Pi Score calculated? Read the FAQ</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            href="/whitepaper"
            className="min-h-[46px] inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-gray-200 hover:border-amber-400/50 hover:text-white transition-colors"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Read the Whitepaper</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
