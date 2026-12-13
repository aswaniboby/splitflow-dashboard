import { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { useExpenses } from "../context/ExpenseContext";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

export default function ExpenseChart() {
  const { filteredExpenses, formatAmount } = useExpenses();

  const chartData = useMemo(() => {
    const grouped = filteredExpenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    return Object.entries(grouped).map(([name, value]) => ({
      name,
      value,
    }));
  }, [filteredExpenses]);

  return (
    <section
      aria-label="Spending by Category Chart"
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
    >
      <h2 className="text-base font-semibold text-slate-900 mb-4">
        Spending Breakdown
      </h2>
      {chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-sm text-slate-400">
          No expenses match current filters.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatAmount(value)} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}