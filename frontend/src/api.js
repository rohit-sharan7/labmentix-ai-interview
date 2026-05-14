const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api'

/**
 * Evaluate an answer via the backend API.
 * @param {Object} params
 * @param {'leetcode'|'aptitude'|'interview'} params.type
 * @param {Object} params.config - { role, difficulty }
 * @param {string|Object} params.question
 * @param {string} params.answer
 * @param {string} [params.language]
 * @returns {Promise<{score: number, feedback: string, model_answer: string, key_concepts: string}>}
 */
export async function evaluateAnswer({ type, config, question, answer, language }) {
  const res = await fetch(`${API_BASE}/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, config, question, answer, language }),
  })

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`)
  }

  return res.json()
}
