import type { id } from "./id"

export const en: typeof id = {
  meta: {
    title: "Wisa — Personal Finance Tracker",
    description:
      "Track income, expenses, wallets, budgets, and savings goals with Wisa—a simple offline-first personal finance app.",
  },
  common: {
    brandAria: "Wisa — home",
    skipToContent: "Skip to content",
    downloadCta: "Download Wisa",
    switchLang: "Switch language",
    scrollToTop: "Back to top",
  },
  nav: {
    features: "Features",
    howItWorks: "How it works",
    privacy: "Privacy",
    faq: "FAQ",
    download: "Download",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "Offline-first personal finance",
    titleLead: "Manage your money.",
    titleAccent: "Calmer, more in control.",
    description:
      "Wisa helps you record income, expenses, wallets, budgets, and savings goals—right from your device, and still works without internet.",
    secondaryCta: "See Features",
    trust: [
      "Works without internet",
      "Data stays on your device",
      "Optional sync",
    ],
    panelCaption: "Wisa / Everyday finance",
    statValue: "100% local",
    statLabel: "Data stored on device",
  },
  benefits: {
    label: "Why Wisa",
    items: [
      {
        title: "Fast",
        description: "Recording a transaction is easy—done in a few steps.",
      },
      {
        title: "Offline",
        description:
          "Keeps working without a network. Your data lives on your device.",
      },
      {
        title: "Organized",
        description: "Budgets, goals, and reports in one place.",
      },
    ],
  },
  features: {
    label: "Core features",
    titleLead: "Everything you need,",
    titleAccent: "nothing you don't.",
    description:
      "Six essentials that keep everyday finances tidy and easy to understand.",
    chips: ["Search", "Filter", "Edit", "Delete"],
    securePoints: ["PIN & biometrics", "JSON/CSV backup", "Optional sync"],
    items: [
      {
        title: "Record Income & Expenses",
        description:
          "Turn daily transactions into a tidy history. Supports search, filter, edit, and delete.",
      },
      {
        title: "Manage Wallets",
        description:
          "Separate cash, bank accounts, e-wallets, or financial goals. See account and wallet balances clearly.",
      },
      {
        title: "Budgets That Feel Real",
        description:
          "Set spending limits per category. Track budget progress automatically from your transactions.",
      },
      {
        title: "Reach Savings Goals",
        description:
          "Add targets and track their progress. Great for emergency funds, holidays, or big purchases.",
      },
      {
        title: "Reports That Read Easily",
        description:
          "Compare income and expenses. Spot spending categories and monthly trends.",
      },
      {
        title: "Safer & Ready to Go Anywhere",
        description: "PIN/biometrics, JSON/CSV backup, and optional sync.",
      },
    ],
  },
  howItWorks: {
    label: "How it works",
    titleLead: "From zero to organized",
    titleAccent: "in three steps.",
    steps: [
      {
        title: "Create an account and wallet",
        description:
          "Start with a main wallet—cash, bank account, or e-wallet.",
      },
      {
        title: "Record a transaction in seconds",
        description: "Income or expense, neatly logged right away.",
      },
      {
        title: "See your finances and set goals",
        description: "Track cash flow, budgets, and your savings goals.",
      },
    ],
  },
  moreFeatures: {
    label: "More features",
    items: [
      "Receipt scanning / OCR",
      "Debt and receivable tracking with reminders",
      "Financial groups",
      "Daily activity and custom categories",
      "Display themes and language support",
      "CSV export with JSON backup and restore",
    ],
  },
  privacy: {
    label: "Privacy & security",
    titleLead: "Your money",
    titleAccent: "stays yours.",
    description:
      "Wisa stores financial data locally with SQLite and can work fully offline. Sync is only active when you choose to log in and turn the service on.",
    points: [
      "Local storage",
      "Optional sync",
      "PIN/biometric protection",
      "Backup and data restore",
    ],
    stamp: "SQLite · Local · Offline",
  },
  download: {
    label: "Download",
    titleLead: "Available for",
    titleAccent: "Android.",
    description: "Download the app, then start logging your first transaction.",
    androidCta: "Download for Android",
    androidMeta: "Android",
    comingSoon: "Other versions coming soon.",
  },
  faq: {
    label: "FAQ",
    titleLead: "Frequently asked",
    titleAccent: "questions.",
    items: [
      {
        question: "Can Wisa be used without internet?",
        answer:
          "Yes. Wisa is built offline-first: you can keep recording income, expenses, and managing wallets without a network connection.",
      },
      {
        question: "Is my data stored on a server?",
        answer:
          "No. Your financial data is stored locally on your device with SQLite. Sync only runs if you choose to log in and turn it on.",
      },
      {
        question: "How does data sync work?",
        answer:
          "Sign in to your account, then enable sync in settings. Without that step, Wisa works entirely locally on your device.",
      },
      {
        question: "Which devices can run Wisa?",
        answer:
          "Wisa is currently available for Android. Other platforms are coming.",
      },
      {
        question: "How do I restore my data?",
        answer:
          "Use a JSON backup file you previously exported, then restore it from the app settings. You can also export your data to CSV.",
      },
      {
        question: "Does the app ask for camera or biometric permissions?",
        answer:
          "Camera access is only requested when you use receipt scanning, and biometrics only if you enable the biometric lock. Both are optional.",
      },
      {
        question: "Is Wisa available for iPhone or macOS?",
        answer:
          "Not yet. Wisa is currently only available for Android, with other platforms coming.",
      },
    ],
  },
  finalCta: {
    label: "Get started",
    titleLead: "Ready to get your everyday finances",
    titleAccent: "in order?",
    description:
      "Log your first transaction and watch your finances move forward—without the hassle.",
    cta: "Download Wisa",
  },
  footer: {
    tagline: "Manage everyday money quickly, calmly, and without internet.",
    navLabel: "Footer navigation",
    madeFor: "Made for everyday finance.",
    rights: "All rights reserved.",
  },
  legal: {
    back: "Back to home",
    toc: "Contents",
    terms: {
      title: "Terms & Conditions — Wisa",
      description:
        "Terms and Conditions for using Wisa, an offline-first personal finance app for Android.",
      label: "Terms & Conditions",
    },
    privacy: {
      title: "Privacy Policy — Wisa",
      description:
        "Wisa's Privacy Policy: your financial data stays local on your device, sync is optional, and you stay in control.",
      label: "Privacy Policy",
    },
  },
  notFound: {
    title: "Page not found.",
    description: "The link you opened doesn't exist or has moved.",
    back: "Back to home",
  },
  mockups: {
    dashboard: {
      greeting: "Hi, Rani",
      balanceLabel: "Total balance",
      balance: 12480000,
      incomeLabel: "Income",
      income: 8500000,
      expenseLabel: "Expenses",
      expense: 3240000,
      walletsLabel: "Wallets",
      wallets: [
        { name: "Cash", amount: 1250000 },
        { name: "BCA", amount: 9400000 },
        { name: "GoPay", amount: 1830000 },
      ],
      recentLabel: "Recent transactions",
      transactions: [
        { title: "Lunch", category: "Food", amount: -45000 },
        { title: "Fuel", category: "Transport", amount: -60000 },
        { title: "Monthly salary", category: "Income", amount: 8500000 },
      ],
    },
    onboarding: {
      stepLabel: "Step 1 of 3",
      title: "Create your first wallet",
      nameLabel: "Wallet name",
      nameValue: "Main wallet",
      balanceLabel: "Starting balance",
      balance: 0,
      action: "Get started",
    },
    transaction: {
      title: "Add transaction",
      expense: "Expense",
      income: "Income",
      amountLabel: "Amount",
      amount: 45000,
      categoryLabel: "Category",
      categories: ["Food", "Transport", "Shopping"],
      walletLabel: "Wallet",
      walletValue: "Main wallet",
      save: "Save transaction",
    },
    goals: {
      title: "Savings goals",
      summaryLabel: "Budget left this month",
      summary: 1250000,
      items: [
        { name: "Emergency fund", saved: 6800000, target: 10000000 },
        { name: "Holiday", saved: 1750000, target: 5000000 },
        { name: "New laptop", saved: 2400000, target: 12000000 },
      ],
    },
    budget: {
      label: "Food & dining",
      spent: 1080000,
      limit: 1500000,
    },
    report: {
      title: "Monthly report",
      incomeLabel: "Income",
      expenseLabel: "Expenses",
      income: 8500000,
      expense: 3240000,
      months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [42, 55, 48, 70, 63, 78],
    },
  },
}
