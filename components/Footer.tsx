'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const MODAL_COPY: Record<string, { title: string; body: string }> = {
  About: {
    title: 'About KOSASIH PiRC',
    body: 'Built by KOSASIH for 100M+ Pioneers across 50+ countries. Open-source decentralized protocol powered by Pi Network and Stellar Soroban Rust WASM.',
  },
  Privacy: {
    title: 'Privacy Policy',
    body: 'Pi Auth Only. No Google, email, or Facebook tracking profiles are collected. Private keys stay in your Pi Wallet and post-quantum enclaves.',
  },
  Terms: {
    title: 'Terms of Service',
    body: 'Trading, copy trading, and Launchpad participation involve risk. Past performance does not guarantee future results. Non-custodial settlement governed by PiRC 1-50.',
  },
  Contact: {
    title: 'Contact KOSASIH Ecosystem',
    body: 'Open-source governance & protocol discussions are hosted at github.com/KOSASIH/PiRC and via Pi Network community channels.',
  },
};

export function Footer() {
  const [modalKey, setModalKey] = useState<string | null>(null);

  return (
    <footer className="border-t border-amber-500/15 bg-[#090B10] pb-24 md:pb-8 pt-8 px-4 sm:px-6 mt-12">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-gray-400">
        <div className="space-y-1">
          <div>
            <span className="font-semibold text-amber-400">KOSASIH PiRC</span>
            <span className="mx-2" aria-hidden="true">-</span>
            <span>Stellar Soroban Rust WASM + Pi Network Testnet (Mainnet Ready)</span>
          </div>
          <div className="text-xs text-gray-400">
            KOSASIH PiRC is independent and not affiliated with Pi Core Team. GitHub:{' '}
            <Link
              href="https://github.com/KOSASIH/PiRC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 underline underline-offset-4"
            >
              github.com/KOSASIH/PiRC
            </Link>
          </div>
          <div className="text-[11px] text-gray-500">
            Forked from PiNetwork/PiRC. Format follows the official PiRC standard. Proposals by KOSASIH are independent and not yet adopted by Pi Core Team.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/audit-mainnet"
            className="min-h-[48px] inline-flex items-center text-amber-300 hover:text-amber-200 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Audit &amp; Mainnet Readiness
          </Link>
          <Link
            href="/staking"
            className="min-h-[48px] inline-flex items-center text-gray-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            Staking
          </Link>
          <Link
            href="/leaderboard"
            className="min-h-[48px] inline-flex items-center text-gray-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            Leaderboard
          </Link>
          <Link
            href="/faq"
            className="min-h-[48px] inline-flex items-center text-gray-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </Link>
          {Object.keys(MODAL_COPY).map((label) => (
            <button
              key={label}
              onClick={() => setModalKey(label)}
              className="min-h-[48px] text-gray-400 hover:text-amber-300 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {modalKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-xl border border-amber-500/30 bg-[#11151E] p-6">
            <h3 className="text-lg font-semibold text-amber-300">{MODAL_COPY[modalKey].title}</h3>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">{MODAL_COPY[modalKey].body}</p>
            <button
              onClick={() => setModalKey(null)}
              className="mt-5 min-h-[48px] w-full rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
