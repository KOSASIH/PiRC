import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Coins,
  FileText,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';

const PROTOCOL_GROUPS = [
  { range: 'PiRC 1-10', focus: 'Core Banking & Pi Score', status: 'Frozen · Draft' },
  { range: 'PiRC 11-20', focus: 'AI & Agents', status: 'Frozen · Draft' },
  { range: 'PiRC 21-30', focus: 'RWA & Marketplace', status: 'Frozen · Draft' },
  { range: 'PiRC 31-40', focus: 'Quantum & Security', status: 'Frozen · Draft' },
  { range: 'PiRC 41-50', focus: 'Governance & Genesis Lock', status: 'Frozen · PiRC-50 Final' },
];

const TOKENOMICS_CARDS = [
  {
    title: 'Total Supply',
    value: '100B Pi (Pi Network)',
  },
  {
    title: 'PiRC Utility',
    value: 'Pi Score, RWA Fee, AI Fee (Demo)',
  },
  {
    title: 'No New Token',
    value: 'PiRC does NOT create new coin',
  },
  {
    title: 'No Pre-Mint',
    value: 'Genesis 1-50 Frozen, No Further Mint',
  },
];

const ROADMAP_PHASES = [
  {
    phase: 'Phase 1 DONE',
    detail: 'Genesis 1-50 Frozen, Build 50/50, Audit 6/6.',
    state: 'done',
  },
  {
    phase: 'Phase 2 DONE',
    detail: 'Wallet, RWA, AI Chat, Audit Page, Landing, PWA.',
    state: 'done',
  },
  {
    phase: 'Phase 3 IN PROGRESS',
    detail: 'Pi Core Team Review.',
    state: 'active',
  },
  {
    phase: 'Phase 4 PENDING',
    detail: 'Mainnet Trigger 4/6 -> Need 6/6.',
    state: 'pending',
  },
  {
    phase: 'Phase 5 VISION',
    detail: '100M+ Pioneers Onboard.',
    state: 'vision',
  },
];

export default function WhitepaperPage() {
  return (
    <div className="space-y-8 pb-6">
      {/* Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>TESTNET ONLY - No Real Pi, No Real Value, No Promise of Profit</span>
        </div>
        <span className="text-xs font-mono text-gray-300">
          GENESIS ETERNAL 1-50 · FROZEN
        </span>
      </section>

      {/* Title Header */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
          <BookOpen className="w-4 h-4" />
          <span>Official Architecture &amp; Protocol Specification Summary</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-white">
          KOSASIH PiRC Whitepaper v1.0 - TESTNET ONLY
        </h1>
        <p className="text-sm text-gray-400">
          Protocol Layer Documentation · 50 Protocols · 50 Contracts · 1 Frozen Genesis
        </p>
      </section>

      {/* Section 1 - Vision & Mission */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-amber-300">Section 1 · Vision &amp; Mission</div>
          <h2 className="mt-1 text-xl font-bold text-white">Vision &amp; Mission</h2>
        </div>

        <div className="rounded-lg border border-amber-400/30 bg-[#090B10] p-5 space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-300">Vision</div>
          <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
            A Super Intelligence Financial System for 100M+ Pioneers, where AI, RWA, and Quantum-Safe Banking work as One.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-300">Mission</div>
          <ul className="space-y-2.5 text-sm text-gray-200">
            <li className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3">
              1. Make Pi usable for real finance (Banking, RWA, Payment).
            </li>
            <li className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3">
              2. Make Pi safe with Quantum-Ready + AI Audit.
            </li>
            <li className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3">
              3. Make Pi transparent with Genesis Frozen Proof.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 2 - 50 Protocols Summary (Table) */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-mono text-amber-300">
              Section 2 · 50 Protocols Summary
            </div>
            <h2 className="mt-1 text-xl font-bold text-white">
              PiRC 1-50 Architecture Overview
            </h2>
          </div>

          <Link
            href="/pirc-protocols"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-xs font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full PiRC 1-50</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#090B10] text-xs font-mono uppercase text-amber-300 border-b border-white/10">
              <tr>
                <th className="px-4 py-3">Protocol Range</th>
                <th className="px-4 py-3">Domain Focus</th>
                <th className="px-4 py-3">Genesis State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-[#11151E]">
              {PROTOCOL_GROUPS.map((row) => (
                <tr key={row.range} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-mono font-semibold text-amber-300 whitespace-nowrap">
                    {row.range}
                  </td>
                  <td className="px-4 py-3 text-white">{row.focus}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-300 whitespace-nowrap">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3 - Tokenomics (Demo) */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Coins className="w-4 h-4" />
            <span>Section 3 · Tokenomics (Demo)</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">
            Tokenomics &amp; Supply Architecture (Demo)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOKENOMICS_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5"
            >
              <div className="text-xs font-mono text-amber-300">{card.title}</div>
              <div className="text-sm font-semibold text-white leading-snug">
                {card.value}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-red-500/50 bg-red-500/15 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base font-bold text-red-200">
            PiRC is NOT a new coin. PiRC is a Protocol Layer on Pi Network. TESTNET ONLY.
          </p>
        </div>
      </section>

      {/* Section 4 - Roadmap (Demo) */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-amber-300">Section 4 · Roadmap (Demo)</div>
          <h2 className="mt-1 text-xl font-bold text-white">Execution Roadmap</h2>
        </div>

        <div className="space-y-3">
          {ROADMAP_PHASES.map((step) => (
            <div
              key={step.phase}
              className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="inline-flex items-center gap-2.5">
                {step.state === 'done' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : step.state === 'active' ? (
                  <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400 shrink-0" />
                )}
                <span
                  className={`text-xs font-mono font-bold ${
                    step.state === 'done'
                      ? 'text-emerald-300'
                      : step.state === 'active'
                        ? 'text-amber-300'
                        : 'text-gray-300'
                  }`}
                >
                  {step.phase}
                </span>
              </div>
              <span className="text-sm text-gray-200">{step.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 - Team & Disclaimer */}
      <section className="rounded-xl border border-amber-400/35 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <Users className="w-4 h-4" />
            <span>Section 5 · Team &amp; Disclaimer</span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">Team &amp; Legal Notice</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
              <FileText className="w-3.5 h-3.5" />
              <span>Team</span>
            </div>
            <p className="text-sm font-semibold text-white">
              Built by KOSASIH - Solo Founder, Open Source, Community Driven.
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#090B10] p-4 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Disclaimer</span>
            </div>
            <p className="text-sm text-gray-200">
              This is a Demo. No Real Pi. No Real Value. No Financial Advice. Do Your Own Research.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/"
            className="min-h-[48px] inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-gray-200 hover:border-amber-400/50 hover:text-white transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/audit"
            className="min-h-[48px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap"
          >
            <span>View Audit Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/faq"
            className="min-h-[48px] inline-flex items-center gap-2 rounded-lg border border-amber-400/45 bg-[#090B10] px-5 py-2.5 text-sm font-semibold text-amber-300 hover:bg-amber-500/15 transition-colors whitespace-nowrap"
          >
            <span>Questions? Read the FAQ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="border-t border-white/10 pt-4 text-xs text-gray-400 leading-relaxed">
          Forked from PiNetwork/PiRC. Format follows the official PiRC standard. Proposals by KOSASIH are independent and not yet adopted by Pi Core Team.
        </p>
      </section>
    </div>
  );
}
