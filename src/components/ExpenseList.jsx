import './ExpenseList.css'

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

export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="card list-card">
      <div className="card-header">
        <div className="card-icon">📋</div>
        <h2>Expenses</h2>
        <span className="list-count">{expenses.length}</span>
      </div>
      <div className="list-body">
        {expenses.length === 0 ? (
          <div className="list-empty">
            <div className="empty-icon">💸</div>
            <div className="empty-text">No expenses yet</div>
            <div className="empty-sub">Add your first expense above</div>
          </div>
        ) : (
          <div className="expense-list">
            {expenses.map((expense, i) => (
              <div
                key={expense.id}
                className="expense-item"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <div
                  className="expense-cat-dot"
                  style={{ background: CATEGORY_COLORS[expense.category] || '#8DC63F' }}
                  title={expense.category}
                >
                  {CATEGORY_ICONS[expense.category]}
                </div>
                <div className="expense-info">
                  <div className="expense-name">{expense.name}</div>
                  <div className="expense-meta">
                    <span
                      className="expense-tag"
                      style={{ color: CATEGORY_COLORS[expense.category], background: `${CATEGORY_COLORS[expense.category]}18` }}
                    >
                      {expense.category}
                    </span>
                  </div>
                </div>
                <div className="expense-right">
                  <div className="expense-amount">${expense.amount.toFixed(2)}</div>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(expense.id)}
                    title="Delete expense"
                    aria-label={`Delete ${expense.name}`}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
