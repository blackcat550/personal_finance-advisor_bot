export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

export interface ProfilePreset {
  id: string;
  label: string;
  description: string;
  monthlyIncome: number;
  savingsTarget: number;
  sampleTransactions: Transaction[];
}

export const EXPENSE_CATEGORIES = [
  "Rent & Housing",
  "Food & Groceries",
  "Transport",
  "Utilities & Bills",
  "Healthcare",
  "Education",
  "Entertainment",
  "Savings & SIP",
];

export const PROFILE_PRESETS: ProfilePreset[] = [
  {
    id: "salaried",
    label: "Salaried Professional",
    description: "Fixed monthly salary with rent, bills, and SIP investments",
    monthlyIncome: 65000,
    savingsTarget: 20000,
    sampleTransactions: [
      { id: "1", title: "Monthly Salary", amount: 65000, type: "income", category: "Salary", date: "2026-11-01" },
      { id: "2", title: "Apartment Rent", amount: 16000, type: "expense", category: "Rent & Housing", date: "2026-11-03" },
      { id: "3", title: "Groceries & Dining", amount: 7500, type: "expense", category: "Food & Groceries", date: "2026-11-07" },
      { id: "4", title: "Metro & Fuel", amount: 3200, type: "expense", category: "Transport", date: "2026-11-10" },
      { id: "5", title: "Nifty 50 Index SIP", amount: 10000, type: "expense", category: "Savings & SIP", date: "2026-11-12" },
    ],
  },
  {
    id: "student",
    label: "College Student",
    description: "Monthly pocket allowance focused on essentials and micro-savings",
    monthlyIncome: 12000,
    savingsTarget: 2500,
    sampleTransactions: [
      { id: "s1", title: "Monthly Allowance", amount: 12000, type: "income", category: "Allowance", date: "2026-11-01" },
      { id: "s2", title: "Hostel Mess & Snacks", amount: 4200, type: "expense", category: "Food & Groceries", date: "2026-11-05" },
      { id: "s3", title: "Books & Printouts", amount: 1400, type: "expense", category: "Education", date: "2026-11-09" },
      { id: "s4", title: "Bus Pass", amount: 800, type: "expense", category: "Transport", date: "2026-11-11" },
    ],
  },
  {
    id: "freelancer",
    label: "Freelancer",
    description: "Variable client payouts with emergency fund prioritization",
    monthlyIncome: 80000,
    savingsTarget: 30000,
    sampleTransactions: [
      { id: "f1", title: "Client Project Milestone", amount: 55000, type: "income", category: "Freelance", date: "2026-11-02" },
      { id: "f2", title: "UI Consulting Retainer", amount: 25000, type: "income", category: "Freelance", date: "2026-11-14" },
      { id: "f3", title: "Co-working & Internet", amount: 6500, type: "expense", category: "Utilities & Bills", date: "2026-11-06" },
      { id: "f4", title: "Emergency Fund Transfer", amount: 20000, type: "expense", category: "Savings & SIP", date: "2026-11-15" },
    ],
  },
  {
    id: "household",
    label: "Household Manager",
    description: "Shared family budget across groceries, healthcare, and education",
    monthlyIncome: 110000,
    savingsTarget: 35000,
    sampleTransactions: [
      { id: "h1", title: "Combined Family Income", amount: 110000, type: "income", category: "Salary", date: "2026-11-01" },
      { id: "h2", title: "Monthly Groceries", amount: 18500, type: "expense", category: "Food & Groceries", date: "2026-11-04" },
      { id: "h3", title: "School Tuition Fee", amount: 15000, type: "expense", category: "Education", date: "2026-11-08" },
      { id: "h4", title: "Electricity & Gas", amount: 4800, type: "expense", category: "Utilities & Bills", date: "2026-11-10" },
    ],
  },
];
