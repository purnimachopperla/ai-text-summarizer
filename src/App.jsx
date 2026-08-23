import { useState } from 'react'
import './App.css'

/* ─── SVG Icon Components ─────────────────────────── */
const SparkleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" fill="currentColor" />
    <path d="M19 16L19.9 18.1L22 19L19.9 19.9L19 22L18.1 19.9L16 19L18.1 18.1L19 16Z" fill="currentColor" opacity="0.7" />
    <path d="M5 4L5.7 5.8L7.5 6.5L5.7 7.2L5 9L4.3 7.2L2.5 6.5L4.3 5.8L5 4Z" fill="currentColor" opacity="0.5" />
  </svg>
)

const BrainIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9.5 2C8.12 2 7 3.12 7 4.5C7 4.72 7.03 4.93 7.08 5.14C6.33 5.39 5.73 5.9 5.35 6.56C4.57 6.6 3.86 6.95 3.36 7.5C2.86 8.06 2.6 8.79 2.6 9.5C2.6 10.5 3.08 11.38 3.83 11.94C3.56 12.38 3.4 12.9 3.4 13.45C3.4 14.66 4.14 15.7 5.19 16.17C5.36 17.22 6.27 18 7.37 18C7.62 18 7.86 17.96 8.09 17.88C8.51 18.55 9.25 19 10.1 19C10.45 19 10.78 18.91 11.07 18.76C11.36 18.91 11.69 19 12.03 19C13.18 19 14.12 18.13 14.24 17.01C14.89 16.83 15.46 16.41 15.82 15.83C16.47 15.97 17.15 15.74 17.6 15.22C18.06 14.68 18.2 13.94 17.97 13.26C18.59 12.7 19 11.9 19 11C19 9.5 17.96 8.23 16.57 7.82C16.24 7.14 15.66 6.6 14.96 6.32C14.73 4.97 13.56 4 12.2 4L12 4C11.72 2.87 10.72 2 9.5 2Z" stroke="url(#brain-grad)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <defs>
      <linearGradient id="brain-grad" x1="2" y1="2" x2="19" y2="19">
        <stop stopColor="#8b5cf6" />
        <stop offset="1" stopColor="#6366f1" />
      </linearGradient>
    </defs>
  </svg>
)

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M5 15H4C2.9 15 2 14.1 2 13V4C2 2.9 2.9 2 4 2H13C14.1 2 15 2.9 15 4V5" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const HistoryIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 12C3 7.03 7.03 3 12 3C14.9 3 17.47 4.32 19.2 6.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M21 12C21 16.97 16.97 21 12 21C9.1 21 6.53 19.68 4.8 17.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M19 2V7H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 22V17H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const WordsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 6H20M4 10H14M4 14H18M4 18H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const ZapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor"/>
  </svg>
)

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6L18 20C18 20.5304 17.7893 21.0391 17.4142 21.4142C17.0391 21.7893 16.5304 22 16 22H8C7.46957 22 6.96086 21.7893 6.58579 21.4142C6.21071 21.0391 6 20.5304 6 20L5 6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const LoadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ─── Mode configuration ──────────────────────────── */
const MODES = [
  {
    id: 'brief',
    label: 'Brief',
    description: '2 sentences',
    icon: '⚡',
  },
  {
    id: 'medium',
    label: 'Medium',
    description: '1 paragraph',
    icon: '📝',
  },
  {
    id: 'detailed',
    label: 'Detailed',
    description: 'Key points',
    icon: '🔍',
  },
]

/* ─── Main App ────────────────────────────────────── */
function App() {
  const [inputText, setInputText]       = useState('')
  const [summaryLength, setSummaryLength] = useState('brief')
  const [summary, setSummary]           = useState('')
  const [loading, setLoading]           = useState(false)
  const [copied, setCopied]             = useState(false)
  const [history, setHistory]           = useState(() => {
    const savedHistory = localStorage.getItem('summaryHistory')
    return savedHistory ? JSON.parse(savedHistory) : []
  })

  /* ── Helpers ── */
  const countWords = (text) => {
    if (!text.trim()) return 0
    return text.trim().split(/\s+/).length
  }

  /* ── API call (unchanged logic) ── */
  const handleSummarize = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:3000/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText, mode: summaryLength }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      setSummary(data.summary)

      const newHistoryItem = {
        id: Date.now(),
        originalText: inputText,
        summary: data.summary,
        mode: summaryLength,
        inputWords: countWords(inputText),
        outputWords: countWords(data.summary),
        date: new Date().toLocaleString(),
      }

      const updatedHistory = [newHistoryItem, ...history]
      setHistory(updatedHistory)
      localStorage.setItem('summaryHistory', JSON.stringify(updatedHistory))
    } catch (error) {
      console.error(error)
      setSummary('Failed to generate summary.')
    } finally {
      setLoading(false)
    }
  }

  /* ── Copy to clipboard ── */
  const handleCopy = async () => {
    if (!summary) return
    await navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  /* ── Clear input and summary ── */
  const handleClear = () => {
    setInputText('')
    setSummary('')
    setCopied(false)
  }

  /* ── Download summary as .txt ── */
  const handleDownload = () => {
    if (!summary) return
    const modeLabel = getModeLabel(summaryLength)
    const uid = crypto.randomUUID().slice(0, 8)
    const generatedAt = new Date().toLocaleString()
    const filename = `summary-${modeLabel.toLowerCase()}-${uid}.txt`
    const content = `AI Text Summarizer — ${modeLabel} Summary\n${'='.repeat(48)}\n\n${summary}\n\nGenerated: ${generatedAt}\nPowered by Google Gemini`
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  /* ── Delete a single history item ── */
  const handleDeleteHistoryItem = (id) => {
    const updated = history.filter((item) => item.id !== id)
    setHistory(updated)
    localStorage.setItem('summaryHistory', JSON.stringify(updated))
  }

  /* ── Clear all history (with confirmation) ── */
  const handleClearAllHistory = () => {
    if (!window.confirm('Clear all summary history? This cannot be undone.')) return
    setHistory([])
    localStorage.removeItem('summaryHistory')
  }

  /* ── Load a history item back into the summary panel ── */
  const handleLoadHistory = (item) => {
    setSummary(item.summary)
    setSummaryLength(item.mode)
    setCopied(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ── Mode label helper ── */
  const getModeLabel = (modeId) =>
    MODES.find((m) => m.id === modeId)?.label ?? modeId

  /* ── Render ── */
  return (
    <div className="app-wrapper">

      {/* ── Ambient background blobs ── */}
      <div className="bg-blob bg-blob--1" aria-hidden="true" />
      <div className="bg-blob bg-blob--2" aria-hidden="true" />

      {/* ════════════ HEADER ════════════ */}
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-logo" aria-label="AI Text Summarizer home">
            <div className="logo-icon-wrap">
              <BrainIcon />
            </div>
            <div className="logo-text">
              <span className="logo-name">SummarizeAI</span>
              <span className="logo-tagline">Summarize smarter. Understand faster.</span>
            </div>
          </div>
          <nav className="header-nav" aria-label="Main navigation">
            <a href="#summarizer" className="nav-link">Summarizer</a>
            <a href="#history" className="nav-link">History</a>
            <span className="nav-badge">
              <ZapIcon />
              Gemini Powered
            </span>
          </nav>
        </div>
      </header>

      {/* ════════════ HERO ════════════ */}
      <section className="hero-section" aria-label="Hero">
        <div className="container hero-content">
          <div className="hero-label">
            <SparkleIcon />
            <span>AI-Powered Text Summarization</span>
          </div>
          <h1 className="hero-heading">
            Turn long text into<br />
            <span className="gradient-text">clear insights.</span>
          </h1>
          <p className="hero-desc">
            Paste any article, document, or note. Choose your summary depth.
            Get an instant, AI-generated summary powered by Google Gemini.
          </p>
          <div className="hero-stats">
            <div className="stat-chip">
              <span className="stat-dot stat-dot--green" />
              Three summary modes
            </div>
            <div className="stat-chip">
              <span className="stat-dot stat-dot--blue" />
              Instant results
            </div>
            <div className="stat-chip">
              <span className="stat-dot stat-dot--purple" />
              History saved locally
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ MAIN SUMMARIZER ════════════ */}
      <main id="summarizer" className="main-content">
        <div className="container">
          <div className="summarizer-grid">

            {/* ── Left: Input ── */}
            <div className="panel panel--input">
              <div className="panel-header">
                <h2 className="panel-title">Your Text</h2>
                <div className="panel-header-actions">
                  <div className="word-count-badge" aria-live="polite">
                    <WordsIcon />
                    <span>{countWords(inputText)} words</span>
                  </div>
                  <button
                    id="clear-btn"
                    className="clear-btn"
                    onClick={handleClear}
                    disabled={!inputText && !summary}
                    aria-label="Clear input and summary"
                    title="Clear input and summary"
                  >
                    <TrashIcon />
                    Clear
                  </button>
                </div>
              </div>

              <textarea
                id="input-textarea"
                className="input-textarea"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your article, notes, document, or any long text here…"
                rows={14}
                aria-label="Text to summarize"
                spellCheck="false"
              />

              {/* ── Mode Selector ── */}
              <div className="mode-section">
                <p className="mode-label">Summary depth</p>
                <div className="mode-selector" role="group" aria-label="Summary mode">
                  {MODES.map((mode) => (
                    <button
                      key={mode.id}
                      id={`mode-${mode.id}`}
                      className={`mode-btn ${summaryLength === mode.id ? 'mode-btn--active' : ''}`}
                      onClick={() => setSummaryLength(mode.id)}
                      aria-pressed={summaryLength === mode.id}
                    >
                      <span className="mode-btn-icon">{mode.icon}</span>
                      <span className="mode-btn-label">{mode.label}</span>
                      <span className="mode-btn-desc">{mode.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Summarize Button ── */}
              <button
                id="summarize-btn"
                className={`summarize-btn ${loading ? 'summarize-btn--loading' : ''}`}
                onClick={handleSummarize}
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    ✨ Summarizing…
                  </>
                ) : (
                  <>
                    <SparkleIcon />
                    ✨ Summarize
                  </>
                )}
              </button>
            </div>

            {/* ── Right: Output ── */}
            <div className="panel panel--output">
              <div className="panel-header">
                <h2 className="panel-title">AI Summary</h2>
                {summary && (
                  <div className="word-count-badge" aria-live="polite">
                    <WordsIcon />
                    <span>{countWords(summary)} words</span>
                  </div>
                )}
              </div>

              {summary ? (
                <div className="result-content" aria-live="polite">
                  <div className="result-mode-chip">
                    {getModeLabel(summaryLength)} Summary
                  </div>
                  <p className="result-text">{summary}</p>
                  <div className="result-actions">
                    <button
                      id="copy-btn"
                      className={`copy-btn ${copied ? 'copy-btn--copied' : ''}`}
                      onClick={handleCopy}
                      aria-label="Copy summary to clipboard"
                    >
                      {copied ? (
                        <>
                          <CheckIcon />
                          Copied!
                        </>
                      ) : (
                        <>
                          <CopyIcon />
                          Copy Summary
                        </>
                      )}
                    </button>
                    <button
                      id="download-btn"
                      className="download-btn"
                      onClick={handleDownload}
                      aria-label="Download summary as text file"
                    >
                      <DownloadIcon />
                      Download .txt
                    </button>
                  </div>
                </div>
              ) : (
                /* ── Empty state ── */
                <div className="empty-state" aria-label="No summary yet">
                  <div className="empty-state-icon" aria-hidden="true">
                    <SparkleIcon />
                  </div>
                  <p className="empty-state-title">Ready to summarize</p>
                  <p className="empty-state-desc">
                    Paste your text on the left, pick a mode, and hit{' '}
                    <strong>✨ Summarize</strong> to get started.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* ════════════ HISTORY ════════════ */}
      <section id="history" className="history-section" aria-label="Summary history">
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <HistoryIcon />
              <h2 className="section-title">Summary History</h2>
              {history.length > 0 && (
                <span className="history-count">{history.length} saved</span>
              )}
            </div>
            {history.length > 0 && (
              <button
                id="clear-all-history-btn"
                className="clear-all-btn"
                onClick={handleClearAllHistory}
                aria-label="Clear all summary history"
              >
                <TrashIcon />
                Clear All
              </button>
            )}
          </div>

          {history.length > 0 ? (
            <div className="history-list">
              {history.map((item) => (
                <article key={item.id} className="history-card">
                  <div className="history-card-header">
                    <div className="history-card-header-left">
                      <span className={`history-mode-badge history-mode-badge--${item.mode}`}>
                        {getModeLabel(item.mode)}
                      </span>
                      <time className="history-date" dateTime={item.date}>
                        {item.date}
                      </time>
                    </div>
                    <button
                      className="history-delete-btn"
                      onClick={() => handleDeleteHistoryItem(item.id)}
                      aria-label={`Delete history item from ${item.date}`}
                      title="Delete this item"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <p
                    className="history-summary history-summary--clickable"
                    onClick={() => handleLoadHistory(item)}
                    title="Click to load this summary"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleLoadHistory(item)}
                  >
                    {item.summary}
                  </p>
                  <div className="history-card-footer">
                    <div className="history-stats-group">
                      <div className="history-stat">
                        <WordsIcon />
                        <span>Input: <strong>{item.inputWords}</strong> words</span>
                      </div>
                      <div className="history-stat">
                        <WordsIcon />
                        <span>Output: <strong>{item.outputWords}</strong> words</span>
                      </div>
                      <div className="history-stat">
                        <ZapIcon />
                        <span>
                          {item.inputWords > 0
                            ? `${Math.round((1 - item.outputWords / item.inputWords) * 100)}% shorter`
                            : '—'}
                        </span>
                      </div>
                    </div>
                    <button
                      className="history-load-btn"
                      onClick={() => handleLoadHistory(item)}
                      aria-label={`Load summary from ${item.date}`}
                    >
                      <LoadIcon />
                      Load Summary
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="history-empty">
              <div className="history-empty-icon" aria-hidden="true">
                <HistoryIcon />
              </div>
              <p className="history-empty-title">No history yet</p>
              <p className="history-empty-desc">
                Your summaries will appear here after you run your first summarization.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ════════════ FOOTER ════════════ */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <BrainIcon />
            <span>SummarizeAI</span>
          </div>
          <p className="footer-desc">
            An AI text summarization tool built with React, Express &amp; Google Gemini.
            Smart India Hackathon Project.
          </p>
          <p className="footer-copy">
            © {new Date().getFullYear()} SummarizeAI — Powered by Google Gemini
          </p>
        </div>
      </footer>

    </div>
  )
}

export default App