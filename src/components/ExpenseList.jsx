import { CheckCircle2, Circle, Trash2, Users, Download } from "lucide-react";
import { useExpenses } from "../context/ExpenseContext";

export default function ExpenseList() {
  const { filteredExpenses, formatAmount, toggleSettle, deleteExpense } =
    useExpenses();

  const handleExportCSV = () => {
    if (filteredExpenses.length === 0) return;

    const headers = [
      "ID",
      "Title",
      "Amount (INR)",
      "Category",
      "Paid By",
      "Split Among",
      "Per Person (INR)",
      "Date",
      "Settled",
    ];

    const rows = filteredExpenses.map((exp) => {
      const perPerson = (exp.amount / exp.splitAmong.length).toFixed(2);
      return [
        exp.id,
        `"${exp.title.replace(/"/g, '""')}"`,
        exp.amount,
        `"${exp.category}"`,
        `"${exp.paidBy}"`,
        `"${exp.splitAmong.join(" | ")}"`,
        perPerson,
        exp.date,
        exp.settled ? "Yes" : "No",
      ].join(",");
    });

    const csvContent = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "splitflow-expenses.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-label="Expense Transactions"
      className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900">
          Recent Expenses ({filteredExpenses.length})
        </h2>

        <button
          type="button"
          onClick={handleExportCSV}
          disabled={filteredExpenses.length === 0}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed px-3 py-1.5 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      </div>

      {filteredExpenses.length === 0 ? (
        <p className="p-8 text-center text-sm text-slate-500">
          No transactions found. Try clearing your filters or adding an expense.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {filteredExpenses.map((exp) => {
            const perPerson = exp.amount / exp.splitAmong.length;
            return (
              <li
                key={exp.id}
                className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                  exp.settled ? "bg-slate-50 opacity-70" : "hover:bg-slate-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleSettle(exp.id)}
                    aria-label={
                      exp.settled ? "Mark as unsettled" : "Mark as settled"
                    }
                    className="mt-1 text-slate-400 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
                  >
                    {exp.settled ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>

                  <div>
                    <p
                      className={`font-medium text-slate-900 ${
                        exp.settled ? "line-through text-slate-500" : ""
                      }`}
                    >
                      {exp.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                      <span className="bg-slate-100 px-2 py-0.5 rounded font-medium text-slate-600">
                        {exp.category}
                      </span>
                      <span>•</span>
                      <span>
                        Paid by <strong>{exp.paidBy}</strong>
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        Split ({exp.splitAmong.length}):{" "}
                        {formatAmount(perPerson)}/each
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0">
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      {formatAmount(exp.amount)}
                    </p>
                    <p className="text-xs text-slate-400">{exp.date}</p>
                  </div>

                  <button
                    onClick={() => deleteExpense(exp.id)}
                    aria-label={`Delete ${exp.title}`}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}