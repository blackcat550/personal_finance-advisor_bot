export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function generateFinancialAdvice(
  prompt: string,
  summary: { totalIncome: number; totalExpenses: number; netSavings: number; profileLabel: string }
): string {
  const q = prompt.toLowerCase();
  const savingsRate =
    summary.totalIncome > 0 ? Math.round((summary.netSavings / summary.totalIncome) * 100) : 0;

  if (q.includes("budget") || q.includes("50/30/20")) {
    const needs = Math.round(summary.totalIncome * 0.5);
    const wants = Math.round(summary.totalIncome * 0.3);
    const savings = Math.round(summary.totalIncome * 0.2);
    return `Based on your ${summary.profileLabel} income of ₹${summary.totalIncome.toLocaleString("en-IN")}, here is a recommended 50/30/20 allocation:\n• Essentials (50%): ₹${needs.toLocaleString("en-IN")}\n• Lifestyle & Wants (30%): ₹${wants.toLocaleString("en-IN")}\n• Savings & Investments (20%): ₹${savings.toLocaleString("en-IN")}\nYour current savings rate is ${savingsRate}%.`;
  }

  if (q.includes("emergency")) {
    const sixMonths = summary.totalExpenses * 6;
    return `For your current monthly expenses of ₹${summary.totalExpenses.toLocaleString("en-IN")}, aim for a 6-month emergency fund of ₹${sixMonths.toLocaleString("en-IN")} parked in a liquid fund or high-interest sweep-in savings account.`;
  }

  if (q.includes("save") || q.includes("saving") || q.includes("overspend")) {
    return `You currently have ₹${summary.netSavings.toLocaleString("en-IN")} (${savingsRate}% of income) available after expenses. Automating a monthly SIP on the 5th of each month before discretionary spending can help keep savings consistent.`;
  }

  return `As your Personal Finance Advisor (${summary.profileLabel} view): Your logged income is ₹${summary.totalIncome.toLocaleString("en-IN")} against ₹${summary.totalExpenses.toLocaleString("en-IN")} in expenses, leaving ₹${summary.netSavings.toLocaleString("en-IN")}. Ask me about a 50/30/20 budget plan, emergency fund target, or expense optimization!`;
}
