import { knowledgeBase } from '../data/knowledgeBase.js'

export function runMatching(job) {
  const text = `${job.title} ${job.description} ${job.requirements}`.toLowerCase()
  const tokens = text.split(/[^a-z0-9]+/).filter(Boolean)

  const results = {}
  for (const profile of knowledgeBase) {
    let hits = 0
    for (const keyword of profile.keywords) {
      // Multi-word keywords (e.g. "rest api") — check as substring in original text
      if (keyword.includes(' ')) {
        if (text.includes(keyword)) hits++
      } else {
        if (tokens.includes(keyword)) hits++
      }
    }
    results[profile.id] = {
      score: Math.round((hits / profile.keywords.length) * 100),
      hits,
      total: profile.keywords.length,
    }
  }
  return results
}
