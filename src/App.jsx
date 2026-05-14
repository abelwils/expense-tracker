import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SummaryPanel from './components/SummaryPanel'
import CurrencyConverter from './components/CurrencyConverter'
import './index.css'
import './App.css'

const CATEGORIES = ['Food', 'Travel', 'Marketing', 'Utilities', 'Other']

export default function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, name: 'Team lunch', amount: 45, category: 'Food' },
    { id: 2, name: 'Flight booking', amount: 120, category: 'Travel' },
    { id: 3, name: 'Ad campaign', amount: 200, category: 'Marketing' },
  ])
  const [baseCurrency] = useState('USD')

  const addExpense = (expense) => {
    setExpenses(prev => [{ ...expense, id: Date.now() }, ...prev])
  }

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  const categoryTotals = CATEGORIES.reduce((acc, cat) => {
    const sum = expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0)
    if (sum > 0) acc[cat] = sum
    return acc
  }, {})

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">
              <span>M</span>
            </div>
            <div>
              <div className="logo-name">Marketing Mojito</div>
              <div className="logo-sub">Expense Tracker</div>
            </div>
          </div>
          <div className="header-badge">
            <span className="badge-dot"></span>
            Live Rates
          </div>
        </div>
      </header>

      <main className="main">
        {/* Left column */}
        <div className="col-left">
          <ExpenseForm onAdd={addExpense} categories={CATEGORIES} />
          <CurrencyConverter total={total} baseCurrency={baseCurrency} />
        </div>

        {/* Right column */}
        <div className="col-right">
          <SummaryPanel
            total={total}
            categoryTotals={categoryTotals}
            expenseCount={expenses.length}
          />
          <ExpenseList
            expenses={expenses}
            onDelete={deleteExpense}
          />
        </div>
      </main>

      <footer className="footer">
        <span>Built for Marketing Mojito · {new Date().getFullYear()}</span>
      </footer>
    </div>
  )
}
