import { useState, useEffect, useRef } from 'react'
import NavLogo from './NavLogo'
import { LANGUAGES, getLangTemplate, DIFF_LABELS } from '../data'
import { evaluateAnswer } from '../api'

export default function Interview({ config, questions, onComplete }) {
  const isLeetCode = config.role === 'LeetCode Coding Challenge'
  const isAptitude = config.role === 'Aptitude & Reasoning'

  const [currentQ, setCurrentQ] = useState(0)
  const [answer, setAnswer] = useState('')
  const [selectedLang, setSelectedLang] = useState('Python')
  const [codeAnswer, setCodeAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(isLeetCode ? 1800 : 120)
  const [camStream, setCamStream] = useState(null)
  const [camError, setCamError] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [scores, setScores] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [answers, setAnswers] = useState([])
  const [sessionStart] = useState(Date.now())

  const videoRef = useRef(null)
  const recognitionRef = useRef(null)
  const timerRef = useRef(null)
  const total = questions.length

  const currentQuestion = questions[currentQ]
  const questionTitle = isLeetCode ? currentQuestion?.title : null
  const questionPrompt = isLeetCode ? currentQuestion?.prompt : (typeof currentQuestion === 'string' ? currentQuestion : currentQuestion)
  const questionConstraints = isLeetCode ? currentQuestion?.constraints : null

  useEffect(() => {
    if (isLeetCode) {
      const template = getLangTemplate(selectedLang, questionPrompt || '')
      setCodeAnswer(template)
    }
  }, [selectedLang, currentQ, isLeetCode])

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [currentQ])

  function startTimer() {
    clearInterval(timerRef.current)
    setTimeLeft(isLeetCode ? 1800 : 120)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); handleSubmit(true); return 0 }
        return prev - 1
      })
    }, 1000)
  }

  function formatTime(s) {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  }

  async function handleSubmit(auto = false) {
    clearInterval(timerRef.current)
    if (submitted) return
    setSubmitted(true)
    setLoading(true)

    const ans = isLeetCode
      ? (codeAnswer.trim() || '(No code written)')
      : (answer.trim() || '(No answer provided)')

    try {
      const type = isLeetCode ? 'leetcode' : isAptitude ? 'aptitude' : 'interview'
      const parsed = await evaluateAnswer({
        type,
        config,
        question: isLeetCode ? currentQuestion : questionPrompt,
        answer: ans,
        language: selectedLang,
      })
      setScores(s => [...s, parsed.score])
      setFeedbacks(f => [...f, parsed])
      setAnswers(a => [...a, ans])
      setFeedback(parsed)
    } catch (e) {
      const fallback = {
        score: ans.length > 80 ? 7 : 4,
        feedback: 'Good attempt! Review the model answer for a more complete solution.',
        model_answer: 'See the key concepts below for the recommended approach.',
        key_concepts: isLeetCode ? 'Algorithm optimization, edge cases, time complexity' : 'Structured thinking, specific examples, measurable outcomes'
      }
      setScores(s => [...s, fallback.score])
      setFeedbacks(f => [...f, fallback])
      setAnswers(a => [...a, ans])
      setFeedback(fallback)
    }
    setLoading(false)
  }

  function handleNext() {
    if (currentQ + 1 >= total) {
      stopCamera()
      onComplete({ scores: [...scores], feedbacks: [...feedbacks], answers: [...answers], elapsed: Math.round((Date.now() - sessionStart) / 1000) })
    } else {
      setCurrentQ(q => q + 1)
      setAnswer('')
      setCodeAnswer('')
      setFeedback(null)
      setSubmitted(false)
      setLoading(false)
    }
  }

  async function toggleCamera() {
    if (camStream) { stopCamera() }
    else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        setCamStream(stream)
        if (videoRef.current) videoRef.current.srcObject = stream
        setCamError(false)
      } catch { setCamError(true) }
    }
  }

  function stopCamera() {
    if (camStream) { camStream.getTracks().forEach(t => t.stop()); setCamStream(null); if (videoRef.current) videoRef.current.srcObject = null }
  }

  function toggleMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) { alert('Voice not supported. Please type your answer.'); return }
    if (isRecording) { recognitionRef.current?.stop(); setIsRecording(false) }
    else {
      const rec = new SpeechRec()
      rec.continuous = true; rec.interimResults = false; rec.lang = 'en-US'
      rec.onresult = e => { const t = Array.from(e.results).map(r => r[0].transcript).join(' '); setAnswer(prev => (prev + ' ' + t).trim()) }
      rec.onerror = () => setIsRecording(false)
      rec.start(); recognitionRef.current = rec; setIsRecording(true)
    }
  }

  const progress = (currentQ / total) * 100
  const scoreClass = feedback ? (feedback.score >= 7 ? 'score-high' : feedback.score >= 5 ? 'score-mid' : 'score-low') : ''
  const timerUrgent = timeLeft < 30

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <nav>
        <NavLogo />
        <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: "'IBM Plex Mono',monospace" }}>
          {config.role} · {DIFF_LABELS[config.difficulty] || config.difficulty}
        </div>
      </nav>

      <div className="interview-wrap">
        <div className="interview-header">
          <div className="q-progress"><div className="q-progress-fill" style={{ width: `${progress}%` }} /></div>
          <div className="q-label">Q {currentQ + 1} / {total}</div>
          <div className="timer-badge" style={timerUrgent ? { background: 'rgba(239,68,68,0.25)', borderColor: '#ef4444' } : {}}>{formatTime(timeLeft)}</div>
        </div>

        <div className="interview-body">
          {/* Camera sidebar */}
          <div className="cam-pane">
            <div className="cam-box">
              {camStream
                ? <video ref={videoRef} autoPlay muted playsInline />
                : <div className="cam-off-msg"><span style={{ fontSize: 28 }}>📷</span><span>Camera off</span></div>
              }
            </div>
            <div className="cam-label">
              {camError
                ? <span style={{ fontSize: 11, color: '#f87171' }}>Camera denied</span>
                : camStream
                  ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, color: 'var(--muted)' }}><span className="live-dot" />Live</span>
                      <button className="btn-secondary" style={{ fontSize: 11, padding: '4px 10px' }} onClick={toggleCamera}>Off</button>
                    </div>
                  )
                  : <button className="btn-secondary" style={{ fontSize: 11, padding: '6px 14px' }} onClick={toggleCamera}>Enable Camera</button>
              }
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
              <div style={{ fontSize: 10.5, color: 'var(--dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Session</div>
              <div className="info-row">
                <span className="info-chip">{config.role.slice(0, 16)}</span>
                <span className="info-chip">{DIFF_LABELS[config.difficulty] || config.difficulty}</span>
                {isLeetCode && <span className="info-chip">Code</span>}
                {isAptitude && <span className="info-chip">Aptitude</span>}
              </div>
            </div>
            {isLeetCode && (
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 10.5, color: 'var(--dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Language</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {LANGUAGES.map(l => (
                    <button key={l} className={`lang-btn${selectedLang === l ? ' active' : ''}`} style={{ width: '100%', textAlign: 'left' }} onClick={() => !submitted && setSelectedLang(l)}>{l}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main question pane */}
          <div className="q-pane">
            <div className="q-box">
              <div className="q-num">
                {isLeetCode ? `Problem ${currentQ + 1} of ${total}` : isAptitude ? `Question ${currentQ + 1}` : `Interview Question ${currentQ + 1}`}
                {isLeetCode && questionTitle && <span style={{ marginLeft: 10, color: '#fb923c', fontWeight: 700 }}>— {questionTitle}</span>}
              </div>
              <div className="q-text">{isLeetCode ? questionPrompt : (typeof questionPrompt === 'string' ? questionPrompt : JSON.stringify(questionPrompt))}</div>
              {questionConstraints && (
                <div className="q-constraints">
                  {questionConstraints.split('|').map((c, i) => <span key={i} className="q-constraint-chip">{c.trim()}</span>)}
                </div>
              )}
            </div>

            {/* Code editor */}
            {isLeetCode ? (
              <div className="code-editor-wrap">
                <div className="code-editor-toolbar">
                  <div className="lang-select-row">
                    {LANGUAGES.map(l => (
                      <button key={l} className={`lang-btn${selectedLang === l ? ' active' : ''}`} onClick={() => !submitted && setSelectedLang(l)}>{l}</button>
                    ))}
                  </div>
                  <span className="editor-label">Code Editor</span>
                </div>
                <textarea
                  className="code-textarea"
                  value={codeAnswer}
                  onChange={e => setCodeAnswer(e.target.value)}
                  placeholder="// Write your solution here..."
                  disabled={submitted}
                  spellCheck={false}
                  onKeyDown={e => {
                    if (e.key === 'Tab') {
                      e.preventDefault()
                      const s = e.target.selectionStart
                      const val = codeAnswer
                      setCodeAnswer(val.substring(0, s) + '  ' + val.substring(e.target.selectionEnd))
                      setTimeout(() => { e.target.selectionStart = e.target.selectionEnd = s + 2 }, 0)
                    }
                  }}
                />
                <div style={{ padding: '8px 14px', background: '#161b22', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 11, color: 'var(--dim)', fontFamily: "'IBM Plex Mono',monospace" }}>Tab = 2 spaces</span>
                  <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }} disabled={submitted && !feedback} onClick={() => !submitted && handleSubmit()}>
                    {submitted && !feedback ? <span className="spinner" /> : 'Submit Code →'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="answer-area">
                <textarea
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  placeholder={isAptitude ? 'Show your working step-by-step...' : 'Type your answer here, or use the mic to speak...'}
                  disabled={submitted}
                  style={{ minHeight: isAptitude ? 140 : 110 }}
                />
                <div className="answer-controls">
                  {!isAptitude && (
                    <button className={`mic-btn${isRecording ? ' recording' : ''}`} onClick={toggleMic} title="Voice input">
                      {isRecording ? '🔴' : '🎤'}
                    </button>
                  )}
                  <button className="btn-primary" style={{ flex: 1 }} disabled={submitted && !feedback} onClick={() => !submitted && handleSubmit()}>
                    {submitted && !feedback
                      ? <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><span className="spinner" /> Evaluating...</span>
                      : 'Submit Answer →'
                    }
                  </button>
                </div>
              </div>
            )}

            {/* Feedback */}
            {(loading || feedback) && (
              <div className="feedback-box">
                <div className="feedback-header">
                  <div className="feedback-title">AI Evaluation</div>
                  {feedback && <div className={`score-badge ${scoreClass}`}>{feedback.score}/10</div>}
                </div>
                {loading && !feedback && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--muted)' }}>
                    <div className="loading-dots"><span /><span /><span /></div>
                    Evaluating your {isLeetCode ? 'code' : 'answer'}...
                  </div>
                )}
                {feedback && !loading && (
                  <>
                    <div className="feedback-text">{feedback.feedback}</div>
                    <div className="feedback-model">
                      <strong>{isLeetCode ? 'Optimal Solution' : 'Model Answer'}</strong>
                      {feedback.model_answer}
                    </div>
                    {feedback.key_concepts && (
                      <div style={{ marginTop: 10, fontSize: 12, color: 'var(--dim)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10 }}>
                        <span style={{ fontWeight: 600, color: 'var(--muted)' }}>
                          {isLeetCode ? '📌 Key Patterns: ' : '📚 Review: '}
                        </span>
                        {feedback.key_concepts}
                      </div>
                    )}
                    <div style={{ marginTop: 14 }}>
                      <button className="btn-primary" onClick={handleNext}>
                        {currentQ + 1 < total ? 'Next Question →' : 'View Results →'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
