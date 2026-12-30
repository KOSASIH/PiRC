'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  MessageSquare,
  Search,
  Send,
  ShieldAlert,
} from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  keywords?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: 'Is PiRC a new coin?',
    answer:
      'No. PiRC is not a coin and not a token sale. There is no pre-mint and no further mint. PiRC is a protocol layer proposed on top of Pi Network.',
    keywords: 'token sale mint protocol coin',
  },
  {
    id: 2,
    question: 'Is KOSASIH affiliated with Pi Core Team?',
    answer:
      'No. KOSASIH is an independent Pioneer effort. Nothing here is officially adopted, endorsed, or reviewed by Pi Core Team unless stated otherwise in writing.',
    keywords: 'official core team pioneer affiliation endorsed',
  },
  {
    id: 3,
    question: 'What are the 50 PiRC?',
    answer:
      '50 protocol proposals, PiRC 1 to 50, grouped in 5 families: core standards, autonomous banking, identity and reputation, AI agents, and governance. Genesis Eternal 1-50 is frozen forever, so the numbering will never change.',
    keywords: 'protocols families genesis eternal frozen numbering',
  },
  {
    id: 4,
    question: 'Is this real money? Can I transact?',
    answer:
      'No. This is a testnet demo. Balances, Pi Score, staking, and RWA values shown are simulated. Never send real Pi to any address shown here.',
    keywords: 'money testnet demo simulated balances staking rwa',
  },
  {
    id: 5,
    question: 'Is it safe? Will you ask for my passphrase?',
    answer:
      'We will never ask for your Pi passphrase, seed phrase, or private key. Anyone who asks is a scammer. Report and block them.',
    keywords: 'security safe scammer seed phrase private key passphrase',
  },
  {
    id: 6,
    question: 'What does 50/50 Build and 6/6 Audit mean?',
    answer:
      '50 of 50 protocol modules build successfully, and 6 of 6 audit hashes verify against the published record. You can check them on the /audit page.',
    keywords: 'build audit hashes verify modules record',
  },
  {
    id: 7,
    question: 'What is Pi Score?',
    answer:
      'A demo reputation score from 0 to 1000 based on identity, contribution, and activity signals proposed in the PiRC identity standard. It has no monetary value.',
    keywords: 'reputation identity score 1000 842',
  },
  {
    id: 8,
    question: 'How can I contribute or review?',
    answer:
      'Read the proposals on GitHub: github.com/KOSASIH/PiRC. Open an issue with your review, correction, or counter-proposal. Serious technical criticism is welcome.',
    keywords: 'contribute review github issue feedback open source',
  },
  {
    id: 9,
    question: 'When mainnet?',
    answer:
      'Only if and when the protocols pass review, security audit, and ecosystem adoption. No date is promised. Anyone promising a date or profit in our name is not us.',
    keywords: 'mainnet launch date roadmap profit',
  },
  {
    id: 10,
    question: 'Who is KOSASIH?',
    answer:
      'An independent Pioneer building protocol proposals in the open since 2019, so the community can review, criticize, and improve them.',
    keywords: 'founder author pioneer 2019 kosasih',
  },
];

const CONTACT_TOPICS = ['Review', 'Bug', 'Partnership', 'Other'] as const;
type ContactTopic = (typeof CONTACT_TOPICS)[number];

const TOAST_MESSAGE =
  'Message saved in demo mode. For real contact, use GitHub Issues.';

function renderAnswer(item: FaqItem) {
  if (item.id === 6) {
    return (
      <>
        50 of 50 protocol modules build successfully, and 6 of 6 audit hashes verify against the published record. You can check them on the{' '}
        <Link
          href="/audit"
          className="text-amber-300 hover:text-amber-200 underline underline-offset-4"
        >
          /audit
        </Link>{' '}
        page.
      </>
    );
  }
  if (item.id === 8) {
    return (
      <>
        Read the proposals on GitHub:{' '}
        <a
          href="https://github.com/KOSASIH/PiRC"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-300 hover:text-amber-200 underline underline-offset-4"
        >
          github.com/KOSASIH/PiRC
        </a>
        . Open an issue with your review, correction, or counter-proposal. Serious technical criticism is welcome.
      </>
    );
  }
  return item.answer;
}

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<number | null>(1);

  const [name, setName] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('Review');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [query]);

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setName('');
    setTopic('Review');
    setMessage('');
    setToast(TOAST_MESSAGE);
  };

  return (
    <div className="space-y-8 pb-6">
      {/* Top Banner */}
      <section className="rounded-xl border border-amber-400/40 bg-[#17130A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>TESTNET ONLY - No Real Pi, No Real Value</span>
        </div>
        <span className="text-xs font-mono text-gray-300">
          GENESIS ETERNAL 1-50 · FROZEN
        </span>
      </section>

      {/* Header + Back Link to /whitepaper */}
      <section className="rounded-xl border border-amber-500/25 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div>
          <Link
            href="/whitepaper"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Whitepaper</span>
          </Link>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
            <HelpCircle className="w-4 h-4" />
            <span>Honest Answers · Open Review</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-gray-300">
            KOSASIH PiRC, independent protocol layer for Pi Network. Testnet demo.
          </p>
        </div>

        {/* Search Box */}
        <div className="relative max-w-xl pt-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions by keyword..."
            aria-label="Search FAQ questions"
            className="w-full min-h-[46px] rounded-lg border border-white/15 bg-[#090B10] pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
          />
        </div>
      </section>

      {/* Accordion FAQ List */}
      <section aria-label="FAQ List" className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#11151E] p-8 text-center space-y-3">
            <HelpCircle className="w-6 h-6 text-amber-300 mx-auto" />
            <p className="text-sm sm:text-base text-gray-200">
              No matching question. Try another keyword or ask on GitHub.
            </p>
            <a
              href="https://github.com/KOSASIH/PiRC/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-[#090B10] px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/15 transition-colors"
            >
              <span>Open a GitHub Issue</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-amber-400/50 bg-[#11151E]'
                    : 'border-white/10 bg-[#11151E] hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    <span className="mr-2 font-mono text-amber-300">{item.id}.</span>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-amber-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/10 px-5 py-4 text-sm text-gray-300 leading-relaxed">
                      {renderAnswer(item)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Contact and Review Section */}
      <section className="rounded-xl border border-amber-400/35 bg-[#11151E] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
              <MessageSquare className="w-4 h-4" />
              <span>Open Source Review &amp; Feedback</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Contact and Review
            </h2>
            <p className="text-sm text-gray-300">
              GitHub:{' '}
              <a
                href="https://github.com/KOSASIH/PiRC"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-300 hover:text-amber-200 underline underline-offset-4"
              >
                github.com/KOSASIH/PiRC
              </a>
            </p>
          </div>

          <a
            href="https://github.com/KOSASIH/PiRC/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open a GitHub Issue</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Security Verification Notice */}
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
          <p className="text-sm text-red-200 leading-relaxed">
            We never contact you first asking for Pi, passphrase, or payment. Verify every account claiming to be KOSASIH.
          </p>
        </div>

        {/* Simple Demo Contact Form (No Email Field, No External Send) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-gray-300"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or Pioneer handle"
                className="w-full min-h-[46px] rounded-lg border border-white/15 bg-[#090B10] px-3.5 text-sm text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-topic"
                className="block text-xs font-mono uppercase tracking-wider text-gray-300"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as ContactTopic)}
                className="w-full min-h-[46px] rounded-lg border border-white/15 bg-[#090B10] px-3.5 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              >
                {CONTACT_TOPICS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-xs font-mono uppercase tracking-wider text-gray-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your review, bug report, or feedback (Demo only - do not include sensitive info)..."
              className="w-full rounded-lg border border-white/15 bg-[#090B10] p-3.5 text-sm text-white placeholder:text-gray-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-400">
              Demo form only · No data leaves your browser.
            </span>
            <button
              type="submit"
              className="min-h-[46px] inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>Submit (Demo)</span>
            </button>
          </div>
        </form>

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
      </section>
    </div>
  );
}
