import './SummaryPanel.css'

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Travel: '#3b82f6',
  Marketing: '#8DC63F',
  Utilities: '#8b5cf6',
  Other: '#6b7280',
}

const CATEGORY_ICONS = {
  Food: '🍔',
  Travel: '✈️',
  Marketing: '📢',
  Utilities: '⚡',
  Other: '📦',
}

export default function SummaryPanel({ total, categoryTotals, expenseCount }) {
  const maxVal = Math.max(...Object.values(categoryTotals), 1)

  return (
    <div className="card summary-card">
      <div className="card-header">
        <div className="card-icon">📊</div>
        <h2>Summary</h2>
      </div>
      <div className="card-body">
        {/* Total */}
        <div className="total-block">
          <div className="total-label">Total Expenses</div>
          <div className="total-amount">${total.toFixed(2)}</div>
          <div className="total-count">{expenseCount} {expenseCount === 1 ? 'entry' : 'entries'}</div>
        </div>

        {/* Category breakdown */}
        <div className="breakdown-title">Spending by Category</div>
        {Object.keys(categoryTotals).length === 0 ? (
          <div className="empty-breakdown">No expenses yet</div>
        ) : (
          <div className="breakdown-list">
            {Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]).map(([cat, amt]) => (
              <div key={cat} className="breakdown-item">
                <div className="breakdown-top">
                  <span className="breakdown-cat">
                    <span className="cat-icon">{CATEGORY_ICONS[cat]}</span>
                    {cat}
                  </span>
                  <span className="breakdown-amt">${amt.toFixed(2)}</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(amt / maxVal) * 100}%`,
                      background: CATEGORY_COLORS[cat] || '#8DC63F'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
