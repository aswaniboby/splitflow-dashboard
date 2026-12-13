import { ArrowDownLeft, ArrowUpRight, Receipt } from "lucide-react";
import { useExpenses } from "../context/ExpenseContext";

export default function SummaryCards() {
  const { balances, formatAmount } = useExpenses();

  const cards = [
    {
      label: "Total Group Spend",
      value: formatAmount(balances.totalGroupSpend),
      icon: Receipt,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "You Are Owed",
      value: formatAmount(balances.youAreOwed),
      icon: ArrowDownLeft,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "You Owe",
      value: formatAmount(balances.youOwe),
      icon: ArrowUpRight,
      color: "text-rose-600 bg-rose-50",
    },
  ];

  return (
    <section
      aria-label="Expense Summary"
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {card.value}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${card.color}`}>
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </section>
  );
}