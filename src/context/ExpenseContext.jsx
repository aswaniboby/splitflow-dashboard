import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { INITIAL_EXPENSES } from "../data/mockData";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("split_expenses_v1");
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedMember, setSelectedMember] = useState("All");

  const [currency, setCurrency] = useState("INR");
  const [rates, setRates] = useState({ INR: 1, USD: 0.012, EUR: 0.011 });

  useEffect(() => {
    localStorage.setItem("split_expenses_v1", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/INR")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setRates({
            INR: 1,
            USD: data.rates.USD,
            EUR: data.rates.EUR,
          });
        }
      })
      .catch(() => console.warn("Using fallback exchange rates"));
  }, []);

  const formatAmount = (amountInINR) => {
    const converted = amountInINR * (rates[currency] || 1);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: currency === "INR" ? 0 : 2,
    }).format(converted);
  };

  const addExpense = (newExpense) => {
    setExpenses((prev) => [
      { ...newExpense, id: crypto.randomUUID(), settled: false },
      ...prev,
    ]);
  };

  const toggleSettle = (id) => {
    setExpenses((prev) =>
      prev.map((exp) =>
        exp.id === id ? { ...exp, settled: !exp.settled } : exp
      )
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const matchesSearch = exp.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || exp.category === selectedCategory;
      const matchesMember =
        selectedMember === "All" ||
        exp.paidBy === selectedMember ||
        exp.splitAmong.includes(selectedMember);
      return matchesSearch && matchesCategory && matchesMember;
    });
  }, [expenses, searchQuery, selectedCategory, selectedMember]);

  const balances = useMemo(() => {
    let totalGroupSpend = 0;
    let youAreOwed = 0;
    let youOwe = 0;

    expenses.forEach((exp) => {
      totalGroupSpend += exp.amount;
      if (exp.settled) return;

      const splitShare = exp.amount / exp.splitAmong.length;

      if (exp.paidBy === "You") {
        const othersCount = exp.splitAmong.filter((m) => m !== "You").length;
        youAreOwed += splitShare * othersCount;
      } else if (exp.splitAmong.includes("You")) {
        youOwe += splitShare;
      }
    });

    return { totalGroupSpend, youAreOwed, youOwe };
  }, [expenses]);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        filteredExpenses,
        balances,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedMember,
        setSelectedMember,
        currency,
        setCurrency,
        formatAmount,
        addExpense,
        toggleSettle,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);