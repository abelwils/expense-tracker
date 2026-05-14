# Expense Tracker — Marketing Mojito

A React-based personal expense tracker built as part of the Web Developer Intern assignment. It lets users log, categorise, and manage expenses — with live currency conversion powered by a real exchange rate API.

**Live:** https://expense-tracker-indol-three-83.vercel.app  
**Repo:** https://github.com/abelwils/expense-tracker

---

## Why I built it this way

The brief asked for a functional tracker. I wanted to go a step further — so I used Marketing Mojito's actual brand colours, added animated category bars, a swap button on the currency converter, and made sure every edge case (API failures, empty states, mobile layout) was handled cleanly rather than left as a blank screen.

The goal was to build something that feels finished, not just functional.

---

## What it does

- Add expenses with a name, amount, and category (Food, Travel, Marketing, Utilities, Other)
- See all entries in a card layout with a delete button on each
- Running total that updates instantly as you add or remove entries
- Category breakdown with animated progress bars showing where the money went
- Live currency converter — fetches real exchange rates daily, supports USD, EUR, GBP, INR, JPY, AUD, CAD, SGD
- Swap button on the converter that flips both currencies and updates the symbol (₹, €, £, etc.) correctly on both sides
- Loading spinner and graceful error message if the API is unavailable — the UI never breaks

---

## Tech

- **React + Vite** — fast, lightweight setup
- **Plain CSS** — no UI kits, no templates, every style written from scratch
- **Open Exchange Rates API** (`open.er-api.com`) — free, no API key, daily live rates
- **Vercel** — deployed and publicly accessible

---

## Components

| Component | What it does |
|---|---|
| `ExpenseForm` | Input form with name, amount, category — validates before adding |
| `ExpenseList` | Card-based list of all expenses with category icons and delete |
| `SummaryPanel` | Total counter + animated spending breakdown by category |
| `CurrencyConverter` | Live rate fetch, currency swap, correct symbols, loading + error states |

---

## Running locally

```bash
git clone https://github.com/abelwils/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

---

## What I'd improve with more time

- **LocalStorage persistence** so expenses aren't wiped on refresh
- **Chart view** for the category breakdown (pie or bar chart)
- **Date tracking** per expense and a filter by date range
- **Multi-currency input** so you can log expenses in different currencies and still see one unified total

---

Built by Abel Wils
