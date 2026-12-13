import { Wallet, Plus } from "lucide-react";
import { useExpenses } from "../context/ExpenseContext";

export default function Header({ onOpenModal }) {
  const { currency, setCurrency } = useExpenses();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Wallet className="w-5 h-5" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Split<span className="text-indigo-600">Flow</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="currency-select" className="sr-only">
            Select Currency
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="text-sm font-medium bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>

          <button
            onClick={onOpenModal}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>
    </header>
  );
}