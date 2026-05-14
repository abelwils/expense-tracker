# Expense Tracker — Marketing Mojito Assignment

A clean, responsive React application built as part of the Web Developer Intern assignment for Marketing Mojito.

## Live Demo
🔗 [https://expense-tracker-indol-three-83.vercel.app](https://expense-tracker-indol-three-83.vercel.app)

## What I Built
A personal Expense Tracker that lets users log, categorise, and manage their expenses — with a live currency conversion feature powered by a public API.

## Features
- Add expenses with a name, amount, and category (Food, Travel, Marketing, Utilities, Other)
- View all expenses in a clean card-based list with delete functionality
- Running total that updates automatically as entries are added or removed
- Category breakdown with animated progress bars
- Live currency conversion using the [Open Exchange Rates API](https://open.er-api.com) — no API key required
- Supports USD, EUR, GBP, INR, JPY, AUD, CAD, SGD
- Graceful loading and error states throughout
- Fully responsive at 1600px and 414px (mobile)

## Tech Stack
- React + Vite
- Plain CSS (no UI kits or templates)
- Open Exchange Rates API (open.er-api.com)
- Deployed on Vercel

## Components
| Component | Description |
|---|---|
| `ExpenseForm` | Form to add new expenses with validation |
| `ExpenseList` | Displays all expenses with delete button |
| `SummaryPanel` | Shows total and spending breakdown by category |
| `CurrencyConverter` | Live currency conversion with API integration |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/abelwils/expense-tracker.git
cd expense-tracker

# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

## API Used
**Open Exchange Rates** (`open.er-api.com`) — A free, no-key-required currency exchange API that returns live rates updated daily.

## Folder Structure
```
src/
├── components/
│   ├── CurrencyConverter.jsx
│   ├── CurrencyConverter.css
│   ├── ExpenseForm.jsx
│   ├── ExpenseForm.css
│   ├── ExpenseList.jsx
│   ├── ExpenseList.css
│   ├── SummaryPanel.jsx
│   └── SummaryPanel.css
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---
Built with ❤️ by Abel Wils