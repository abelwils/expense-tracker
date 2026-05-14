import { useState } from 'react'
import './ExpenseForm.css'

export default function ExpenseForm({ onAdd, categories }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const handleSubmit = () => {
    if (!name.trim()) return triggerError('Please enter an expense name.')
    if (!amount || isNaN(amount) || Number(amount) <= 0) return triggerError('Enter a valid amount.')

    onAdd({ name: name.trim(), amount: parseFloat(Number(amount).toFixed(2)), category })
    setName('')
    setAmount('')
    setCategory(categories[0])
    setError('')
  }

  const triggerError = (msg) => {
    setError(msg)
    setShake(true)
    setTimeout(() => setShake(false), 400)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className={`card form-card ${shake ? 'shake' : ''}`}>
      <div className="card-header">
        <div className="card-icon">➕</div>
        <h2>Add Expense</h2>
      </div>
      <div className="card-body">
        <div className="form-group">
          <label className="form-label">Expense Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Team lunch"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={60}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Amount (USD)</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">$</span>
              <input
                className="form-input with-prefix"
                type="number"
                placeholder="0.00"
                value={amount}
                min="0"
                step="0.01"
                onChange={e => setAmount(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-input form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <div className="form-error">⚠ {error}</div>}

        <button className="btn-add" onClick={handleSubmit}>
          <span>Add Expense</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </div>
  )
}
