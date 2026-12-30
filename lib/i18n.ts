export type Locale = 'en' | 'id';

export type Dict = Record<string, string>;

export const TRANSLATIONS: Record<Locale, Dict> = {
  en: {
    // Safety & Badges
    'safety.banner': 'TESTNET ONLY. No Real Pi. No Real Value.',
    'safety.frozen': 'GENESIS ETERNAL 1-50 · FROZEN',
    'badge.fictional': 'FICTIONAL DEMO DATA',
    'badge.simulation': 'SIMULATION ONLY',
    'proof.title': 'Proof, Not Promise.',
    'footer.independent': 'KOSASIH PiRC is independent and not affiliated with Pi Core Team.',
    'footer.attribution':
      'Forked from PiNetwork/PiRC. Format follows the official PiRC standard. Proposals by KOSASIH are independent and not yet adopted by Pi Core Team.',

    // Common buttons
    'btn.back': 'Back',
    'btn.view': 'View',
    'btn.submit': 'Submit',
    'btn.cancel': 'Cancel',
    'btn.confirm': 'Confirm',
    'btn.close': 'Close',
    'btn.dismiss': 'Dismiss',
    'btn.launchPi': 'Launch App with Pi',

    // Header Nav
    'nav.ecosystem': 'Ecosystem',
    'nav.superAi': 'Super AI',
    'nav.hyperAi': 'Hyper AI',
    'nav.banking': 'Banking',
    'nav.staking': 'Staking',
    'nav.pirc': 'PiRC 1-50',
    'nav.auditMainnet': 'Audit & Mainnet',
    'nav.leaderboard': 'Leaderboard',
    'nav.faq': 'FAQ',

    // BottomNav
    'bottom.home': 'Home',
    'bottom.wallet': 'Wallet',
    'bottom.rwa': 'RWA',
    'bottom.ai': 'AI',
    'bottom.profile': 'Profile',

    // Footer
    'footer.auditLink': 'Audit & Mainnet Readiness',
    'footer.staking': 'Staking',
    'footer.leaderboard': 'Leaderboard',
    'footer.faq': 'FAQ',
    'footer.about': 'About',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.contact': 'Contact',

    // Home Hero
    'home.badge': 'GENESIS ETERNAL 1-50 · FROZEN FOREVER',
    'home.subtitle': 'The Super Intelligence Financial System for Pi Network',
    'home.desc': 'Built by KOSASIH for 100M+ Pioneers. 50 Protocols. 50 Contracts. 1 Genesis. Frozen Forever.',
    'home.ctaWallet': 'Launch App with Pi (Demo)',
    'home.ctaPirc': 'View PiRC 1-50 (Demo)',
    'home.ctaConnect': 'Connect Pi Testnet Wallet',
    'home.ctaConnecting': 'Connecting Pi Testnet...',
    'home.ctaConnected': 'Pi Testnet Connected',
    'home.proofSubtitle':
      'Genesis Eternal 1-50 - FROZEN - Ready for Pi Core Team Review, NOT YET Mainnet Live',
    'home.proofNote': 'No Promise of Profit. No Real Pi. Demo Only.',
    'home.viewAudit': 'View Audit Page',
    'home.viewGithub': 'View Repo on GitHub',

    // Whitepaper UI
    'wp.title': 'KOSASIH PiRC Whitepaper v1.0 - TESTNET ONLY',
    'wp.subtitle': 'Protocol Layer Documentation · 50 Protocols · 50 Contracts · 1 Frozen Genesis',
    'wp.viewFullPirc': 'View Full PiRC 1-50',
    'wp.backHome': 'Back to Home',
    'wp.viewAudit': 'View Audit Page',
    'wp.readFaq': 'Questions? Read the FAQ',

    // Audit UI
    'audit.title': 'Audit & Mainnet Readiness - Proof, Not Promise.',
    'audit.subtitle':
      'Verifiable Genesis Freeze state, 50/50 contract scaffolding audit checks, and PiRC-20 Mainnet Trigger status (Demo).',
    'audit.verifyAllHash': 'Verify All Hash (Demo)',
    'audit.checkTriggerAgain': 'Check Trigger Again (Demo)',
    'audit.section1': 'Section 1 · Genesis Freeze Proof',
    'audit.section2': 'Section 2 · Build & Audit Checklist',
    'audit.section3': 'Section 3 · Mainnet Trigger (PiRC-20)',

    // FAQ Page
    'faq.backWhitepaper': 'Back to Whitepaper',
    'faq.eyebrow': 'Honest Answers · Open Review',
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'KOSASIH PiRC, independent protocol layer for Pi Network. Testnet demo.',
    'faq.searchPlaceholder': 'Search questions by keyword...',
    'faq.empty': 'No matching question. Try another keyword or ask on GitHub.',
    'faq.openIssue': 'Open a GitHub Issue',
    'faq.contactEyebrow': 'Open Source Review & Feedback',
    'faq.contactTitle': 'Contact and Review',
    'faq.securityNote': 'We never contact you first asking for Pi, passphrase, or payment.',
    'faq.securityVerify': 'Verify every account claiming to be KOSASIH.',
    'faq.formName': 'Name',
    'faq.formNamePlaceholder': 'Your name or Pioneer handle',
    'faq.formTopic': 'Topic',
    'faq.formMessage': 'Message',
    'faq.formMessagePlaceholder': 'Write your review, bug report, or feedback (Demo only - do not include sensitive info)...',
    'faq.formHint': 'Demo form only · No data leaves your browser.',
    'faq.formSubmit': 'Submit (Demo)',
    'faq.toast': 'Message saved in demo mode. For real contact, use GitHub Issues.',
    'faq.topicReview': 'Review',
    'faq.topicBug': 'Bug',
    'faq.topicPartnership': 'Partnership',
    'faq.topicOther': 'Other',

    // Leaderboard Page
    'lb.eyebrow': 'PiRC Identity Standard · Simulated Ranking',
    'lb.title': 'Pi Score Leaderboard',
    'lb.subtitle': 'Demo ranking of fictional Pioneers. Testnet only, no rewards, no monetary value.',
    'lb.youHandle': 'You (Demo Pioneer)',
    'lb.youTag': 'YOU',
    'lb.rankLinePrefix': 'Rank',
    'lb.rankLineMid': 'of 10 demo Pioneers · Tier:',
    'lb.yourScoreNote': 'Your score is simulated in this testnet demo.',
    'lb.pointsToPass': '13 points to pass Rank #6',
    'lb.boostLink': 'Boost your score in the staking demo',
    'lb.podiumTitle': 'Top 3 Podium',
    'lb.podiumSub': 'Fictional Demo Entries',
    'lb.fullTitle': 'Full Rankings (1–10)',
    'lb.fullSub': 'FICTIONAL DEMO DATA · No rewards, no airdrops, no monetary value',
    'lb.searchPlaceholder': 'Search handle or country...',
    'lb.filterAll': 'All',
    'lb.empty': 'No demo Pioneer matches. Try another keyword.',
    'lb.colRank': 'Rank',
    'lb.colPioneer': 'Pioneer',
    'lb.colCountry': 'Country',
    'lb.colTier': 'Tier',
    'lb.colScore': 'Pi Score / 1000',
    'lb.howTitle': 'How Pi Score Works',
    'lb.howSub': 'PiRC Identity Standard Proposal',
    'lb.weightTx': 'Transaction History',
    'lb.weightStaking': 'Staking History',
    'lb.weightLoan': 'Loan Repayment',
    'lb.weightCommunity': 'Community Contribution',
    'lb.weightsNote': 'Weights are a PiRC proposal, open for review on GitHub. Not an official Pi metric.',
    'lb.faqLink': 'How is Pi Score calculated? Read the FAQ',
    'lb.whitepaperLink': 'Read the Whitepaper',

    // Staking Page
    'stk.eyebrow': 'PiRC Staking Proposal · Reputation Simulation',
    'stk.title': 'Staking · Lock Pi, Boost Pi Score (Demo)',
    'stk.subtitle': 'Simulated staking on testnet. No real Pi moves. No yield. No profit.',
    'stk.honesty':
      'Locking in this demo earns no Pi, no interest, and no rewards. It only shows how a Pi Score boost could work under the PiRC staking proposal.',
    'stk.availableLabel': 'Available to lock (demo)',
    'stk.poolCap': 'Pool cap: 1,000 Pi',
    'stk.lockedLabel': 'Currently locked (demo)',
    'stk.activeLocksCount': 'active locks',
    'stk.activeLockSingle': 'active lock',
    'stk.scoreLabel': 'Your Pi Score',
    'stk.scoreSub': 'Rank #7 · Demo Pioneer',
    'stk.formTitle': 'Simulate a Demo Lock',
    'stk.formSub': 'Select amount and lock duration to preview a reputation-only Pi Score boost.',
    'stk.amountLabel': 'Amount (max 1,000 Pi demo)',
    'stk.customPlaceholder': 'Custom amount (1 - 1,000 Pi)',
    'stk.durationLabel': 'Lock Duration',
    'stk.dur3': '3 months',
    'stk.dur6': '6 months',
    'stk.dur12': '12 months',
    'stk.boostPrefix': 'Pi Score boost +',
    'stk.boostRules':
      'Boost applies only while locked in this simulation. Maximum Pi Score is 1000. Boost is reputation only, it has no monetary value.',
    'stk.previewTitle': 'Live Preview (Simulation)',
    'stk.previewYouLock': 'You lock',
    'stk.previewFor': 'for',
    'stk.previewMonths': 'months',
    'stk.previewRankLabel': 'Projected rank on demo leaderboard:',
    'stk.previewRef': 'Reference demo scores: Rank #6 is 855, Rank #5 is 887.',
    'stk.storageHint': 'Stored locally in your browser · Demo data only',
    'stk.lockButton': 'Lock in Demo',
    'stk.errInvalid': 'Enter a valid demo Pi amount greater than 0.',
    'stk.errNotEnough': 'Not enough demo Pi available.',
    'stk.activeTitle': 'Active Demo Locks',
    'stk.activeSub': 'Persisted in localStorage (Demo)',
    'stk.empty': 'No active demo locks yet. Try locking 250 Pi for 6 months.',
    'stk.statusBadge': 'ACTIVE (DEMO)',
    'stk.startLabel': 'Start:',
    'stk.unlockLabel': 'Unlock:',
    'stk.boostLabel': 'Boost:',
    'stk.cancelLock': 'Cancel Demo Lock',
    'stk.progressLabel': 'Lock Progress (Demo)',
    'stk.howTitle': 'How It Works',
    'stk.step1': 'Choose amount and duration.',
    'stk.step2': 'Pi Score boost applies in the simulation.',
    'stk.step3': 'At unlock, boost ends. Nothing is paid out, because nothing real was locked.',
    'stk.howNote': 'Mechanics are a PiRC proposal, open for review on GitHub. Not an official Pi feature.',
    'stk.readFaq': 'Read the FAQ',
    'stk.viewLeaderboard': 'View Leaderboard',
    'stk.modalTitle': 'Confirm Demo Lock',
    'stk.modalAmount': 'Amount',
    'stk.modalDuration': 'Duration',
    'stk.modalBoost': 'Pi Score boost',
    'stk.simNotice': 'This is a simulation. No real Pi will move.',
    'stk.toastCancelled': 'Demo lock cancelled. No real Pi was involved.',
    'stk.toastCreatedSuffix': 'No real Pi moved.',

    // Secondary Page Links
    'wallet.stakingLink': 'Lock Pi Demo, Boost Pi Score',
    'profile.leaderboardLink': 'View Pi Score Leaderboard',
  },
  id: {
    // Safety & Badges
    'safety.banner': 'HANYA TESTNET. Bukan Pi Asli. Tidak Ada Nilai Asli.',
    'safety.frozen': 'GENESIS ETERNAL 1-50 · DIBEKUKAN',
    'badge.fictional': 'DATA DEMO FIKTIF',
    'badge.simulation': 'HANYA SIMULASI',
    'proof.title': 'Bukti, Bukan Janji.',
    'footer.independent': 'KOSASIH PiRC bersifat independen dan tidak berafiliasi dengan Pi Core Team.',
    'footer.attribution':
      'Di-fork dari PiNetwork/PiRC. Format mengikuti standar resmi PiRC. Proposal oleh KOSASIH bersifat independen dan belum diadopsi oleh Pi Core Team.',

    // Common buttons
    'btn.back': 'Kembali',
    'btn.view': 'Lihat',
    'btn.submit': 'Kirim',
    'btn.cancel': 'Batal',
    'btn.confirm': 'Konfirmasi',
    'btn.close': 'Tutup',
    'btn.dismiss': 'Tutup',
    'btn.launchPi': 'Buka Aplikasi dengan Pi',

    // Header Nav
    'nav.ecosystem': 'Ekosistem',
    'nav.superAi': 'Super AI',
    'nav.hyperAi': 'Hyper AI',
    'nav.banking': 'Perbankan',
    'nav.staking': 'Staking',
    'nav.pirc': 'PiRC 1-50',
    'nav.auditMainnet': 'Audit & Mainnet',
    'nav.leaderboard': 'Peringkat',
    'nav.faq': 'FAQ',

    // BottomNav
    'bottom.home': 'Beranda',
    'bottom.wallet': 'Dompet',
    'bottom.rwa': 'RWA',
    'bottom.ai': 'AI',
    'bottom.profile': 'Profil',

    // Footer
    'footer.auditLink': 'Kesiapan Audit & Mainnet',
    'footer.staking': 'Staking',
    'footer.leaderboard': 'Peringkat',
    'footer.faq': 'FAQ',
    'footer.about': 'Tentang',
    'footer.privacy': 'Privasi',
    'footer.terms': 'Ketentuan',
    'footer.contact': 'Kontak',

    // Home Hero
    'home.badge': 'GENESIS ETERNAL 1-50 · DIBEKUKAN SELAMANYA',
    'home.subtitle': 'Sistem Keuangan Super Intelligence untuk Pi Network',
    'home.desc': 'Dibangun oleh KOSASIH untuk 100M+ Pioneer. 50 Protokol. 50 Kontrak. 1 Genesis. Dibekukan Selamanya.',
    'home.ctaWallet': 'Buka Aplikasi dengan Pi (Demo)',
    'home.ctaPirc': 'Lihat PiRC 1-50 (Demo)',
    'home.ctaConnect': 'Hubungkan Wallet Pi Testnet',
    'home.ctaConnecting': 'Menghubungkan Pi Testnet...',
    'home.ctaConnected': 'Pi Testnet Terhubung',
    'home.proofSubtitle':
      'Genesis Eternal 1-50 - DIBEKUKAN - Siap untuk Tinjauan Pi Core Team, BELUM Mainnet Live',
    'home.proofNote': 'Tanpa Janji Keuntungan. Bukan Pi Asli. Hanya Demo.',
    'home.viewAudit': 'Lihat Halaman Audit',
    'home.viewGithub': 'Lihat Repo di GitHub',

    // Whitepaper UI
    'wp.title': 'KOSASIH PiRC Whitepaper v1.0 - HANYA TESTNET',
    'wp.subtitle': 'Dokumentasi Lapisan Protokol · 50 Protokol · 50 Kontrak · 1 Genesis Dibekukan',
    'wp.viewFullPirc': 'Lihat PiRC 1-50 Lengkap',
    'wp.backHome': 'Kembali ke Beranda',
    'wp.viewAudit': 'Lihat Halaman Audit',
    'wp.readFaq': 'Ada Pertanyaan? Baca FAQ',

    // Audit UI
    'audit.title': 'Audit & Kesiapan Mainnet - Bukti, Bukan Janji.',
    'audit.subtitle':
      'Status pembekuan Genesis yang dapat diverifikasi, pemeriksaan 50/50 kontrak, dan status pemicu mainnet PiRC-20 (Demo).',
    'audit.verifyAllHash': 'Verifikasi Semua Hash (Demo)',
    'audit.checkTriggerAgain': 'Periksa Pemicu Lagi (Demo)',
    'audit.section1': 'Bagian 1 · Bukti Pembekuan Genesis',
    'audit.section2': 'Bagian 2 · Daftar Periksa Build & Audit',
    'audit.section3': 'Bagian 3 · Pemicu Mainnet (PiRC-20)',

    // FAQ Page
    'faq.backWhitepaper': 'Kembali ke Whitepaper',
    'faq.eyebrow': 'Jawaban Jujur · Tinjauan Terbuka',
    'faq.title': 'Pertanyaan yang Sering Diajukan',
    'faq.subtitle': 'KOSASIH PiRC, lapisan protokol independen untuk Pi Network. Demo testnet.',
    'faq.searchPlaceholder': 'Cari pertanyaan berdasarkan kata kunci...',
    'faq.empty': 'Tidak ada pertanyaan yang cocok. Coba kata kunci lain atau tanyakan di GitHub.',
    'faq.openIssue': 'Buka Issue di GitHub',
    'faq.contactEyebrow': 'Tinjauan & Masukan Open Source',
    'faq.contactTitle': 'Kontak dan Tinjauan',
    'faq.securityNote': 'Kami tidak pernah menghubungi Anda lebih dulu untuk meminta Pi, passphrase, atau pembayaran.',
    'faq.securityVerify': 'Verifikasi setiap akun yang mengaku sebagai KOSASIH.',
    'faq.formName': 'Nama',
    'faq.formNamePlaceholder': 'Nama atau handle Pioneer Anda',
    'faq.formTopic': 'Topik',
    'faq.formMessage': 'Pesan',
    'faq.formMessagePlaceholder': 'Tulis tinjauan, laporan bug, atau masukan Anda (Hanya demo - jangan masukkan data sensitif)...',
    'faq.formHint': 'Formulir demo saja · Tidak ada data yang keluar dari browser Anda.',
    'faq.formSubmit': 'Kirim (Demo)',
    'faq.toast': 'Pesan tersimpan dalam mode demo. Untuk kontak asli, gunakan GitHub Issues.',
    'faq.topicReview': 'Tinjauan',
    'faq.topicBug': 'Bug',
    'faq.topicPartnership': 'Kemitraan',
    'faq.topicOther': 'Lainnya',

    // Leaderboard Page
    'lb.eyebrow': 'Standar Identitas PiRC · Peringkat Simulasi',
    'lb.title': 'Peringkat Pi Score',
    'lb.subtitle': 'Peringkat demo dari Pioneer fiktif. Hanya testnet, tanpa hadiah, tanpa nilai uang.',
    'lb.youHandle': 'Anda (Demo Pioneer)',
    'lb.youTag': 'ANDA',
    'lb.rankLinePrefix': 'Peringkat',
    'lb.rankLineMid': 'dari 10 Pioneer demo · Tier:',
    'lb.yourScoreNote': 'Skor Anda disimulasikan dalam demo testnet ini.',
    'lb.pointsToPass': '13 poin untuk melewati Peringkat #6',
    'lb.boostLink': 'Tingkatkan skor Anda di demo staking',
    'lb.podiumTitle': 'Podium 3 Besar',
    'lb.podiumSub': 'Entri Demo Fiktif',
    'lb.fullTitle': 'Peringkat Lengkap (1–10)',
    'lb.fullSub': 'DATA DEMO FIKTIF · Tanpa hadiah, tanpa airdrop, tanpa nilai uang',
    'lb.searchPlaceholder': 'Cari handle atau negara...',
    'lb.filterAll': 'Semua',
    'lb.empty': 'Tidak ada Pioneer demo yang cocok. Coba kata kunci lain.',
    'lb.colRank': 'Peringkat',
    'lb.colPioneer': 'Pioneer',
    'lb.colCountry': 'Negara',
    'lb.colTier': 'Tier',
    'lb.colScore': 'Pi Score / 1000',
    'lb.howTitle': 'Cara Kerja Pi Score',
    'lb.howSub': 'Proposal Standar Identitas PiRC',
    'lb.weightTx': 'Riwayat Transaksi',
    'lb.weightStaking': 'Riwayat Staking',
    'lb.weightLoan': 'Pembayaran Pinjaman',
    'lb.weightCommunity': 'Kontribusi Komunitas',
    'lb.weightsNote': 'Bobot ini adalah proposal PiRC yang terbuka untuk ditinjau di GitHub. Bukan metrik resmi Pi.',
    'lb.faqLink': 'Bagaimana Pi Score dihitung? Baca FAQ',
    'lb.whitepaperLink': 'Baca Whitepaper',

    // Staking Page
    'stk.eyebrow': 'Proposal Staking PiRC · Simulasi Reputasi',
    'stk.title': 'Staking · Kunci Pi, Tingkatkan Pi Score (Demo)',
    'stk.subtitle': 'Simulasi staking di testnet. Tidak ada Pi asli yang berpindah. Tanpa imbal hasil. Tanpa keuntungan.',
    'stk.honesty':
      'Mengunci dalam demo ini tidak menghasilkan Pi, bunga, atau hadiah. Ini hanya menunjukkan bagaimana peningkatan Pi Score dapat bekerja dalam proposal staking PiRC.',
    'stk.availableLabel': 'Tersedia untuk dikunci (demo)',
    'stk.poolCap': 'Batas simulasi: 1,000 Pi',
    'stk.lockedLabel': 'Sedang dikunci (demo)',
    'stk.activeLocksCount': 'kunci aktif',
    'stk.activeLockSingle': 'kunci aktif',
    'stk.scoreLabel': 'Pi Score Anda',
    'stk.scoreSub': 'Peringkat #7 · Demo Pioneer',
    'stk.formTitle': 'Simulasikan Kunci Demo',
    'stk.formSub': 'Pilih jumlah dan durasi kunci untuk melihat pratinjau peningkatan Pi Score khusus reputasi.',
    'stk.amountLabel': 'Jumlah (maks 1,000 Pi demo)',
    'stk.customPlaceholder': 'Jumlah khusus (1 - 1,000 Pi)',
    'stk.durationLabel': 'Durasi Kunci',
    'stk.dur3': '3 bulan',
    'stk.dur6': '6 bulan',
    'stk.dur12': '12 bulan',
    'stk.boostPrefix': 'Peningkatan Pi Score +',
    'stk.boostRules':
      'Peningkatan hanya berlaku selama dikunci dalam simulasi ini. Pi Score maksimum adalah 1000. Peningkatan hanya bersifat reputasi, tanpa nilai uang.',
    'stk.previewTitle': 'Pratinjau Langsung (Simulasi)',
    'stk.previewYouLock': 'Anda mengunci',
    'stk.previewFor': 'selama',
    'stk.previewMonths': 'bulan',
    'stk.previewRankLabel': 'Proyeksi peringkat di leaderboard demo:',
    'stk.previewRef': 'Skor demo acuan: Peringkat #6 adalah 855, Peringkat #5 adalah 887.',
    'stk.storageHint': 'Disimpan lokal di browser Anda · Hanya data demo',
    'stk.lockButton': 'Kunci di Demo',
    'stk.errInvalid': 'Masukkan jumlah Pi demo yang valid lebih dari 0.',
    'stk.errNotEnough': 'Pi demo yang tersedia tidak mencukupi.',
    'stk.activeTitle': 'Kunci Demo Aktif',
    'stk.activeSub': 'Disimpan di localStorage (Demo)',
    'stk.empty': 'Belum ada kunci demo aktif. Coba kunci 250 Pi selama 6 bulan.',
    'stk.statusBadge': 'AKTIF (DEMO)',
    'stk.startLabel': 'Mulai:',
    'stk.unlockLabel': 'Buka Kunci:',
    'stk.boostLabel': 'Peningkatan:',
    'stk.cancelLock': 'Batalkan Kunci Demo',
    'stk.progressLabel': 'Progres Kunci (Demo)',
    'stk.howTitle': 'Cara Kerja',
    'stk.step1': 'Pilih jumlah dan durasi.',
    'stk.step2': 'Peningkatan Pi Score berlaku dalam simulasi.',
    'stk.step3': 'Saat dibuka, peningkatan berakhir. Tidak ada yang dibayarkan karena tidak ada Pi asli yang dikunci.',
    'stk.howNote': 'Mekanisme ini adalah proposal PiRC yang terbuka untuk ditinjau di GitHub. Bukan fitur resmi Pi.',
    'stk.readFaq': 'Baca FAQ',
    'stk.viewLeaderboard': 'Lihat Peringkat',
    'stk.modalTitle': 'Konfirmasi Kunci Demo',
    'stk.modalAmount': 'Jumlah',
    'stk.modalDuration': 'Durasi',
    'stk.modalBoost': 'Peningkatan Pi Score',
    'stk.simNotice': 'Ini simulasi. Tidak ada Pi asli yang akan berpindah.',
    'stk.toastCancelled': 'Kunci demo dibatalkan. Tidak ada Pi asli yang terlibat.',
    'stk.toastCreatedSuffix': 'Tidak ada Pi asli yang berpindah.',

    // Secondary Page Links
    'wallet.stakingLink': 'Kunci Pi Demo, Tingkatkan Pi Score',
    'profile.leaderboardLink': 'Lihat Peringkat Pi Score',
  },
};

export interface LocalizedFaqItem {
  id: number;
  question: string;
  answer: string;
  keywords: string;
}

export const FAQ_ITEMS_BY_LANG: Record<Locale, LocalizedFaqItem[]> = {
  en: [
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
  ],
  id: [
    {
      id: 1,
      question: 'Apakah PiRC koin baru?',
      answer:
        'Tidak. PiRC bukan koin dan bukan penjualan token. Tidak ada pre-mint dan tidak ada mint tambahan. PiRC adalah lapisan protokol yang diusulkan di atas Pi Network.',
      keywords: 'koin token mint protokol coin',
    },
    {
      id: 2,
      question: 'Apakah KOSASIH berafiliasi dengan Pi Core Team?',
      answer:
        'Tidak. KOSASIH adalah upaya Pioneer independen. Tidak ada di sini yang secara resmi diadopsi, didukung, atau ditinjau oleh Pi Core Team kecuali dinyatakan secara tertulis.',
      keywords: 'resmi core team pioneer afiliasi',
    },
    {
      id: 3,
      question: 'Apa itu 50 PiRC?',
      answer:
        '50 proposal protokol, PiRC 1 sampai 50, yang dikelompokkan dalam 5 keluarga: standar inti, perbankan otonom, identitas dan reputasi, agen AI, serta tata kelola. Genesis Eternal 1-50 dibekukan selamanya sehingga penomorannya tidak akan pernah berubah.',
      keywords: 'protokol genesis eternal beku penomoran',
    },
    {
      id: 4,
      question: 'Apakah ini uang asli? Bisakah saya bertransaksi?',
      answer:
        'Tidak. Ini adalah demo testnet. Saldo, Pi Score, staking, dan nilai RWA yang ditampilkan bersifat simulasi. Jangan pernah mengirim Pi asli ke alamat mana pun yang ditampilkan di sini.',
      keywords: 'uang asli testnet demo saldo staking rwa transaksi',
    },
    {
      id: 5,
      question: 'Apakah ini aman? Apakah Anda akan meminta passphrase saya?',
      answer:
        'Kami tidak pernah meminta passphrase Pi, seed phrase, atau private key Anda. Siapa pun yang memintanya adalah penipu. Laporkan dan blokir mereka.',
      keywords: 'aman keamanan passphrase seed phrase private key penipu',
    },
    {
      id: 6,
      question: 'Apa arti 50/50 Build dan 6/6 Audit?',
      answer:
        '50 dari 50 modul protokol berhasil di-build, dan 6 dari 6 hash audit terverifikasi terhadap catatan yang dipublikasikan. Anda dapat memeriksanya di halaman /audit.',
      keywords: 'build audit hash verifikasi modul catatan',
    },
    {
      id: 7,
      question: 'Apa itu Pi Score?',
      answer:
        'Skor reputasi demo dari 0 sampai 1000 berdasarkan sinyal identitas, kontribusi, dan aktivitas yang diusulkan dalam standar identitas PiRC. Skor ini tidak memiliki nilai uang.',
      keywords: 'reputasi identitas skor 1000 842',
    },
    {
      id: 8,
      question: 'Bagaimana cara berkontribusi atau meninjau?',
      answer:
        'Baca proposal di GitHub: github.com/KOSASIH/PiRC. Buka issue dengan tinjauan, koreksi, atau usulan tandingan Anda. Kritik teknis yang serius sangat diterima.',
      keywords: 'kontribusi tinjau github issue open source',
    },
    {
      id: 9,
      question: 'Kapan mainnet?',
      answer:
        'Hanya jika dan saat protokol lolos tinjauan, audit keamanan, dan adopsi ekosistem. Tidak ada tanggal yang dijanjikan. Siapa pun yang menjanjikan tanggal atau keuntungan atas nama kami bukanlah kami.',
      keywords: 'mainnet tanggal rilis keuntungan',
    },
    {
      id: 10,
      question: 'Siapa KOSASIH?',
      answer:
        'Seorang Pioneer independen yang membangun proposal protokol secara terbuka sejak 2019, agar komunitas dapat meninjau, mengkritik, dan menyempurnakannya.',
      keywords: 'pendiri penulis pioneer 2019 kosasih',
    },
  ],
};

export function translate(locale: Locale, key: string): string {
  return TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.en[key] ?? '';
}
