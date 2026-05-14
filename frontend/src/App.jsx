import { useState } from 'react'
import './index.css'
import Landing from './components/Landing'
import Setup from './components/Setup'
import Interview from './components/Interview'
import Results from './components/Results'
import { QUESTIONS_DB, DIFFICULTY_MAP } from './data'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [setupRole, setSetupRole] = useState(null)
  const [config, setConfig] = useState(null)
  const [questions, setQuestions] = useState([])
  const [results, setResults] = useState(null)

  function goToSetup(role) {
    setSetupRole(role || 'Software Engineer')
    setScreen('setup')
  }

  function startSession({ role, difficulty, questionCount }) {
    const roleDB = QUESTIONS_DB[role]
    let pool = []
    if (roleDB) {
      pool = roleDB[difficulty] || []
      if (!pool.length) {
        const d = DIFFICULTY_MAP[role] || DIFFICULTY_MAP.default
        pool = roleDB[d[0]] || []
      }
    }
    if (!pool.length) pool = QUESTIONS_DB['Software Engineer']['Entry']
    const shuffled = [...pool].sort(() => Math.random() - 0.5)
    setConfig({ role, difficulty, questionCount })
    setQuestions(shuffled.slice(0, questionCount))
    setScreen('interview')
  }

  return (
    <>
      <div className="grid-bg" />
      <div className="orb orb1" />
      <div className="orb orb2" />
      {screen === 'landing' && <Landing onStart={goToSetup} />}
      {screen === 'setup' && (
        <Setup
          initialRole={setupRole}
          onBack={() => setScreen('landing')}
          onStart={startSession}
        />
      )}
      {screen === 'interview' && config && (
        <Interview
          config={config}
          questions={questions}
          onComplete={res => { setResults(res); setScreen('results') }}
        />
      )}
      {screen === 'results' && config && results && (
        <Results
          config={config}
          questions={questions}
          scores={results.scores}
          feedbacks={results.feedbacks}
          answers={results.answers}
          elapsed={results.elapsed}
          onRestart={() => goToSetup(config.role)}
        />
      )}
    </>
  )
}
