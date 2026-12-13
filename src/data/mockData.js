export const MEMBERS = ["You", "Aarav", "Priya", "Rohan"];

export const CATEGORIES = [
  "Food & Dining",
  "Rent & Utilities",
  "Groceries",
  "Travel",
  "Entertainment",
];

export const INITIAL_EXPENSES = [
  {
    id: "1",
    title: "Monthly Apartment Rent",
    amount: 24000,
    category: "Rent & Utilities",
    paidBy: "You",
    splitAmong: ["You", "Aarav", "Priya", "Rohan"],
    date: "2026-12-01",
    settled: false,
  },
  {
    id: "2",
    title: "Weekend Dinner & Drinks",
    amount: 3200,
    category: "Food & Dining",
    paidBy: "Aarav",
    splitAmong: ["You", "Aarav", "Priya", "Rohan"],
    date: "2026-12-05",
    settled: false,
  },
  {
    id: "3",
    title: "Supermarket Groceries",
    amount: 1800,
    category: "Groceries",
    paidBy: "Priya",
    splitAmong: ["You", "Priya", "Rohan"],
    date: "2026-12-08",
    settled: false,
  },
  {
    id: "4",
    title: "Uber to Airport",
    amount: 900,
    category: "Travel",
    paidBy: "You",
    splitAmong: ["You", "Rohan"],
    date: "2026-12-10",
    settled: true,
  },
];