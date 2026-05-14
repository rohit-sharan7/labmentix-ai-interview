import NavLogo from './NavLogo'
import { DIFF_LABELS } from '../data'

export default function Results({ config, questions, scores, feedbacks, elapsed, onRestart }) {
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0
  const passed = scores.filter(s => s >= 6).length
  const grade = avg >= 9 ? 'A+' : avg >= 8 ? 'A' : avg >= 7 ? 'B' : avg >= 6 ? 'C' : 'D'
  const gradeLabel = avg >= 8 ? 'Excellent Performance!' : avg >= 6 ? 'Good Performance' : 'Needs Improvement'
  const gradeSub = avg >= 8
    ? `Outstanding! You scored well above average for ${config.role}. You're interview-ready.`
    : avg >= 6 ? 'Solid foundation — review the model answers and key concepts to sharpen your edge.'
    : 'Focus on the model answers and key concepts below, then practice again to improve.'
  const m = Math.floor(elapsed / 60)
  const s = elapsed % 60

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <nav>
        <NavLogo />
        <button className="btn-primary" onClick={onRestart}>Practice Again</button>
      </nav>

      <div className="results-wrap">
        <div className="grade-hero">
          <div className="grade-circle">{grade}</div>
          <div className="grade-title">{gradeLabel}</div>
          <div className="grade-sub">{gradeSub}</div>
          <div style={{ marginTop: 10, fontSize: 12, color: 'rgba(232,236,244,0.38)', fontFamily: "'IBM Plex Mono',monospace" }}>
            {config.role} · {DIFF_LABELS[config.difficulty] || config.difficulty}
          </div>
        </div>

        <div className="results-metrics">
          <div className="result-metric"><div className="result-metric-val">{avg.toFixed(1)}</div><div className="result-metric-lbl">Avg Score / 10</div></div>
          <div className="result-metric"><div className="result-metric-val">{passed}/{questions.length}</div><div className="result-metric-lbl">Passed (≥6)</div></div>
          <div className="result-metric"><div className="result-metric-val">{m}m {s}s</div><div className="result-metric-lbl">Time Taken</div></div>
        </div>

        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Question Breakdown</div>
          {questions.map((q, i) => {
            const fb = feedbacks[i] || {}
            const sc = scores[i] || 0
            const cls = sc >= 7 ? 'score-high' : sc >= 5 ? 'score-mid' : 'score-low'
            const displayQ = typeof q === 'object' ? q.title || q.prompt : q
            return (
              <div key={i} className="q-result">
                <div className="q-result-header">
                  <div className="q-result-text">Q{i + 1}: {displayQ?.length > 110 ? displayQ.slice(0, 110) + '…' : displayQ}</div>
                  <div className={`score-badge ${cls}`}>{sc}/10</div>
                </div>
                <div className="q-result-detail">{fb.feedback || ''}</div>
                {fb.key_concepts && (
                  <div style={{ marginTop: 6, fontSize: 11.5, color: 'var(--dim)' }}>
                    <span style={{ fontWeight: 600 }}>Review: </span>{fb.key_concepts}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', paddingBottom: 8 }}>
          <button className="btn-primary" style={{ padding: '14px 36px', fontSize: 15 }} onClick={onRestart}>
            Start New Session →
          </button>
        </div>

        <footer>© 2025 Labmentix · AI Interview &amp; Assessment Platform</footer>
      </div>
    </div>
  )
}
