import { generateFinancialAdvice } from "../../lib/chat.server";

export async function handleChatRequest(body: {
  message: string;
  summary: { totalIncome: number; totalExpenses: number; netSavings: number; profileLabel: string };
}) {
  const reply = generateFinancialAdvice(body.message, body.summary);
  return {
    role: "assistant" as const,
    content: reply,
    timestamp: new Date().toISOString(),
  };
}
