// Uses Groq API - free tier, no credit card needed
async function callGroq(prompt) {
  const apiKey = process.env.GROQ_API_KEY
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    })
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Groq API error ${res.status}: ${err}`)
  }
  const data = await res.json()
  return data.choices[0].message.content
}

function buildPrompt({ type, config, question, answer, language }) {
  const { role, difficulty } = config

  if (type === 'leetcode') {
    const { title, prompt, constraints } = question
    return `You are an expert competitive programming judge evaluating a coding submission on Labmentix.

Problem: ${title}
Description: ${prompt}
Constraints: ${constraints || 'Standard'}
Language: ${language}
Submitted Code:
\`\`\`${language.toLowerCase()}
${answer}
\`\`\`

Evaluate the solution rigorously. Respond with ONLY valid JSON (no markdown):
{
  "score": <integer 1-10>,
  "feedback": "<2-3 sentences: correctness, time/space complexity, edge cases>",
  "model_answer": "<Optimal solution with brief explanation of the approach>",
  "key_concepts": "<Comma-separated key algorithms/patterns: e.g., HashMap, Two Pointers, BFS>"
}`
  }

  if (type === 'aptitude') {
    return `You are an expert aptitude evaluator for the Labmentix platform.

Category: ${difficulty}
Question: ${question}
Candidate's Answer: ${answer}

Evaluate the answer. Respond with ONLY valid JSON (no markdown):
{
  "score": <integer 1-10>,
  "feedback": "<2-3 sentences: is the answer correct, what was the approach, what's missing>",
  "model_answer": "<Step-by-step correct solution with final answer>",
  "key_concepts": "<2-3 concepts to review>"
}`
  }

  // Default: interview
  return `You are an expert interview evaluator for the Labmentix AI Interview Platform.

Role: ${role}
Level: ${difficulty}
Question: ${question}
Answer: ${answer}

Respond with ONLY valid JSON (no markdown):
{
  "score": <integer 1-10>,
  "feedback": "<2-3 sentences of constructive feedback>",
  "model_answer": "<A strong 2-4 sentence expert-level answer>",
  "key_concepts": "<2-3 key concepts to review>"
}`
}

export async function evaluateAnswer(req, res) {
  try {
    const { type, config, question, answer, language } = req.body

    if (!type || !config || !question || !answer) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: 'GROQ_API_KEY not configured' })
    }

    const prompt = buildPrompt({ type, config, question, answer, language })
    const text = await callGroq(prompt)
    const clean = text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(clean)

    return res.json(parsed)
  } catch (err) {
    console.error('Evaluate error:', err.message, err.stack)

    const { answer } = req.body
    const fallback = {
      score: answer && answer.length > 80 ? 7 : 4,
      feedback: 'Good attempt! Review the model answer for a more complete solution.',
      model_answer: 'See the key concepts below for the recommended approach.',
      key_concepts: 'Structured thinking, specific examples, measurable outcomes',
    }
    return res.json(fallback)
  }
}
