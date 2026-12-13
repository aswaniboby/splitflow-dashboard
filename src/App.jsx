import { useState } from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import FilterBar from "./components/FilterBar";
import ExpenseChart from "./components/ExpenseChart";
import ExpenseList from "./components/ExpenseList";
import ExpenseForm from "./components/ExpenseForm";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <ExpenseProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Header onOpenModal={() => setIsModalOpen(true)} />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <SummaryCards />
          <FilterBar />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2">
              <ExpenseList />
            </div>
            <div className="lg:col-span-1">
              <ExpenseChart />
            </div>
          </div>
        </main>

        <ExpenseForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </ExpenseProvider>
  );
}