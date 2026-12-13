# SplitFlow — Interactive Split-Expense & Finance Dashboard

A responsive frontend dashboard built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Lucide Icons** for tracking group/personal expenses, splitting bills, filtering records, visualizing category spending, converting currencies via a live exchange-rate API, and exporting filtered data to CSV.

## Live Demo
👉 **[View Live App on Vercel](https://splitflow-dashboard.vercel.app/)**

*(Replace `YOUR_VERCEL_LIVE_URL_HERE` with your actual `https://...vercel.app` link.)*

## Features
- **Expense Splitting & Balances:** Track total group spend, how much you are owed, and how much you owe across members, with one-click settle/unsettle and delete actions.
- **Add & Split Modal:** Create new expenses with description, amount, date, category, payer, and split participants.
- **Search & Multi-Filters:** Filter transactions live by title search, category, and member.
- **Interactive Category Chart:** Dynamic Recharts donut chart that updates automatically with active filters and currency formatting.
- **Live Currency Conversion:** Switch between `INR`, `USD`, and `EUR` using live rates from `open.er-api.com` (with fallback rates).
- **CSV Export:** Download currently filtered expenses as `splitflow-expenses.csv`.
- **Persistence & Accessibility:** Saves state in `localStorage` with semantic landmarks, labels, and keyboard-friendly focus states.

## Tech Stack
- React + Vite
- Tailwind CSS
- Recharts
- Lucide React

## Run Locally
```bash
npm install
npm run dev
