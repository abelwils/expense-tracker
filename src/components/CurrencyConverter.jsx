import { useState, useEffect } from 'react'
import './CurrencyConverter.css'

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD']

const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  SGD: 'S$',
}

export default function CurrencyConverter({ total, baseCurrency }) {
  const [displayBase, setDisplayBase] = useState(baseCurrency)
  const [targetCurrency, setTargetCurrency] = useState('INR')
  const [rate, setRate] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const handleSwap = () => {
    const prev = displayBase
    setDisplayBase(targetCurrency)
    setTargetCurrency(prev)
  }

  useEffect(() => {
    if (targetCurrency === displayBase) {
      setRate(1)
      setError(null)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(
      `https://open.er-api.com/v6/latest/${displayBase}`,
      { signal: controller.signal }
    )
      .then(res => {
        if (!res.ok) throw new Error('API error')
        return res.json()
      })
      .then(data => {
        if (data.result !== 'success') throw new Error('API error')
        setRate(data.rates[targetCurrency])
        setLastUpdated(data.time_last_update_utc ? data.time_last_update_utc.slice(0, 16) : '')
        setLoading(false)
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError('Could not fetch live rates. Using estimated rate.')
          setRate(null)
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [targetCurrency, displayBase])

  const converted = rate !== null ? (total * rate).toFixed(2) : null
  const baseSymbol = CURRENCY_SYMBOLS[displayBase] || displayBase
  const targetSymbol = CURRENCY_SYMBOLS[targetCurrency] || targetCurrency

  return (
    <div className="card converter-card">
      <div className="card-header">
        <div className="card-icon">💱</div>
        <h2>Currency Converter</h2>
      </div>
      <div className="card-body">
        <div className="converter-row">
          <div className="converter-from">
            <div className="currency-label">From</div>
            <div className="currency-box base">
              <span className="currency-code">{displayBase}</span>
              <span className="currency-amount">{baseSymbol}{total.toFixed(2)}</span>
            </div>
          </div>

          <div
            className={`converter-arrow ${loading ? 'spin' : ''}`}
            onClick={handleSwap}
            style={{ cursor: 'pointer' }}
            title="Swap currencies"
          >⇄</div>

          <div className="converter-to">
            <div className="currency-label">To</div>
            <select
              className="currency-select"
              value={targetCurrency}
              onChange={e => setTargetCurrency(e.target.value)}
            >
              {CURRENCIES.filter(c => c !== displayBase).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="converter-result">
          {loading && (
            <div className="result-loading">
              <div className="spinner" />
              <span>Fetching live rate…</span>
            </div>
          )}
          {!loading && error && (
            <div className="result-error">
              <span className="error-icon">⚠</span>
              <span>{error}</span>
            </div>
          )}
          {!loading && !error && converted !== null && (
            <div className="result-value">
              <div className="result-main">
                <span className="result-currency">{targetCurrency}</span>
                <span className="result-number">{targetSymbol}{Number(converted).toLocaleString()}</span>
              </div>
              {lastUpdated && (
                <div className="result-meta">Rate as of {lastUpdated}</div>
              )}
              {rate !== null && (
                <div className="result-rate">1 {displayBase} = {rate.toFixed(4)} {targetCurrency}</div>
              )}
            </div>
          )}
          {!loading && total === 0 && (
            <div className="result-zero">Add expenses to see conversion</div>
          )}
        </div>
      </div>
    </div>
  )
}