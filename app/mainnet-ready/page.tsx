'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Eye,
  FileCheck2,
  HelpCircle,
  Lock,
  ScrollText,
  ShieldCheck,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

const SUBMISSION_SUMMARY = [
  'KOSASIH PiRC - Independent Community Proposal',
  '50 frozen protocols (Genesis Eternal PiRC 1-50).',
  'Build 50/50 PASS. Audit 6/6 Hash Verified.',
  'Whitepaper, FAQ, bilingual EN/ID, dark/light mode, read-only admin demo included.',
  'Status: prepared, NOT submitted yet, NOT adopted, NOT on mainnet. Testnet demo only.',
  'Review requested from Pi Core Team.',
].join('\n');

const REVIEW_LINKS: Array<{
  href: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { href: '/whitepaper', labelKey: 'mr.linkWp', icon: BookOpen },
  { href: '/pirc-protocols', labelKey: 'mr.linkPirc', icon: ScrollText },
  { href: '/audit', labelKey: 'mr.linkAudit', icon: ShieldCheck },
  { href: '/faq', labelKey: 'mr.linkFaq', icon: HelpCircle },
  { href: '/admin-demo', labelKey: 'mr.linkAdmin', icon: Eye },
  { href: '/leaderboard', labelKey: 'mr.linkLeaderboard', icon: Trophy },
  { href: '/staking', labelKey: 'mr.linkStaking', icon: Lock },
];

const READINESS_CHECKLIST: Array<{ labelKey: string; done: boolean }> = [
  { labelKey: 'mr.chk1', done: true },
  { labelKey: 'mr.chk2', done: true },
  { labelKey: 'mr.chk3', done: true },
  { labelKey: 'mr.chk4', done: true },
  { labelKey: 'mr.chk5', done: true },
  { labelKey: 'mr.chk6', done: true },
  { labelKey: 'mr.chk7', done: true },
  { labelKey: 'mr.chk8', done: false },
  { labelKey: 'mr.chk9', done: false },
  { labelKey: 'mr.chk10', done: false },
];

const MAINNET_REQUIREMENTS = [
  'mr.req1',
  'mr.req2',
  'mr.req3',
  'mr.req4',
  'mr.req5',
];

export default function MainnetReadyPage() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopySummary = async () => {
    setCopyError(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SUBMISSION_SUMMARY);
      } else {
        const area = document.createElement('textarea');
        area.value = SUBMISSION_SUMMARY;
        area.setAttribute('readonly', '');
        area.className = 'fixed -left-[9999px] top-0 opacity-0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (!ok) {
          setCopyError(true);
          return;
        }
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = SUBMISSION_SUMMARY;
        area.setAttribute('readonly', '');
        area.className = 'fixed -left-[9999px] top-0 opacity-0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 3000);
          return;
        }
      } catch {
        // Fallback failed as well
      }
      setCopyError(true);
    }
  };

  return (
    <div className="space-y-8 pb-6 overflow-x-hidden">
      {/* Safety Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{t('safety.banner')}</span>
        </div>
        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-200">
          {t('mr.badge')}
        </span>
      </section>

      {/* Hero Section */}
      <section className="rounded-xl border border-amber-500/30 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span>{t('mr.eyebrow')}</span>
          </div>
          <span className="rounded border border-amber-400/50 bg-amber-500/20 px-3 py-1 text-[11px] font-mono font-bold text-amber-300">
            {t('mr.badge')}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white">{t('mr.title')}</h1>
        <p className="text-base sm:text-lg font-medium text-amber-300">{t('mr.subtitle')}</p>

        <div className="rounded-lg border border-amber-400/35 bg-[#090B10] p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-sm text-gray-200 leading-relaxed">{t('mr.intro')}</p>
        </div>
      </section>

      {/* Section 1: One-Page Summary */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('mr.sec1Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('mr.sec1Sub')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#090B10] p-5 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
              {t('mr.sumWhatLabel')}
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">{t('mr.sumWhatVal')}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090B10] p-5 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
              {t('mr.sumWhyLabel')}
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">{t('mr.sumWhyVal')}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090B10] p-5 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
              {t('mr.sumProofLabel')}
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">{t('mr.sumProofVal')}</p>
          </div>
          <div className="rounded-xl border border-amber-400/35 bg-[#090B10] p-5 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
              {t('mr.sumAskLabel')}
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">{t('mr.sumAskVal')}</p>
          </div>
        </div>
      </section>

      {/* Section 2: Review Links */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('mr.sec2Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('mr.sec2Sub')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {REVIEW_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[58px] rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 flex items-center justify-between gap-3 hover:border-amber-400/60 transition-colors"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 text-amber-300 shrink-0" />
                  <span className="text-sm font-semibold text-white truncate">
                    {t(item.labelKey)}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 3: Readiness Checklist */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('mr.sec3Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('mr.sec3Sub')}</p>
        </div>

        <ul className="space-y-2.5">
          {READINESS_CHECKLIST.map((item) => (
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

      {/* Section 4: What Mainnet Would Require */}
      <section className="rounded-xl border border-white/10 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('mr.sec4Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('mr.sec4Sub')}</p>
        </div>

        <ol className="space-y-2.5">
          {MAINNET_REQUIREMENTS.map((key, index) => (
            <li
              key={key}
              className="rounded-lg border border-white/10 bg-[#090B10] px-4 py-3 flex items-start gap-3"
            >
              <span className="font-mono text-xs font-bold text-amber-300 mt-0.5 shrink-0">
                {index + 1}.
              </span>
              <span className="text-sm text-gray-200 leading-relaxed">{t(key)}</span>
            </li>
          ))}
        </ol>

        <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-200">
          {t('mr.reqNote')}
        </div>
      </section>

      {/* Section 5: Copy Submission Summary */}
      <section className="rounded-xl border border-amber-400/35 bg-[#11151E] p-6 space-y-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold text-white">{t('mr.sec5Title')}</h2>
          <p className="mt-1 text-xs font-mono text-gray-400">{t('mr.sec5Sub')}</p>
        </div>

        <pre className="rounded-lg border border-white/10 bg-[#090B10] p-4 text-xs sm:text-sm font-mono text-gray-200 whitespace-pre-wrap break-words leading-relaxed">
          {SUBMISSION_SUMMARY}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[48px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>{t('mr.copied')}</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="w-4 h-4 shrink-0" />
                <span>{t('mr.copyBtn')}</span>
              </>
            )}
          </button>

          {copied && (
            <span
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded border border-emerald-400/45 bg-emerald-500/15 px-3 py-1.5 text-xs font-mono font-bold text-emerald-300"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {t('mr.copied')}
            </span>
          )}

          {copyError && (
            <span role="alert" className="text-xs font-mono text-red-300">
              {t('mr.copyFallback')}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
