// Unified Vocabulary Database Service
// Aggregates 1,050 Words across Kids (350), Normal/Adults (350), and Professional (350)

import { KIDS_WORDS } from '../data/kidsWordsData'
import { NORMAL_WORDS } from '../data/normalWordsData'
import { PROFESSIONAL_WORDS } from '../data/professionalWordsData'
import { enrichWord } from '../utils/wordUsageEnricher'

// Combined Master Dataset (all 1,050 words enriched via Word Usage Engine)
export const MASTER_VOCABULARY = [
  ...KIDS_WORDS.map(enrichWord),
  ...NORMAL_WORDS.map(enrichWord),
  ...PROFESSIONAL_WORDS.map(enrichWord)
]

// Index by ID for O(1) instant lookup
const ID_INDEX = new Map()
MASTER_VOCABULARY.forEach((w) => ID_INDEX.set(w.id, w))

export const vocabDatabase = {
  /**
   * Returns master database stats
   */
  getStats() {
    return {
      totalWords: MASTER_VOCABULARY.length,
      kidsCount: KIDS_WORDS.length,
      normalCount: NORMAL_WORDS.length,
      professionalCount: PROFESSIONAL_WORDS.length,
      categories: [
        { id: 'kid', label: 'Kids Wonder Adventure', count: KIDS_WORDS.length, color: '#FF6B6B' },
        { id: 'normal', label: 'Everyday Adults & Fluency', count: NORMAL_WORDS.length, color: '#6366F1' },
        { id: 'professional', label: 'Executive & Enterprise Terms', count: PROFESSIONAL_WORDS.length, color: '#00F0FF' }
      ]
    }
  },

  /**
   * Retrieve word by unique ID
   */
  getWordById(id) {
    return ID_INDEX.get(Number(id)) || null
  },

  /**
   * Get words by category
   * @param {'kid' | 'normal' | 'professional' | 'all'} category
   */
  getWordsByCategory(category = 'all') {
    if (category === 'kid') return MASTER_VOCABULARY.filter((w) => w.category === 'kid')
    if (category === 'normal') return MASTER_VOCABULARY.filter((w) => w.category === 'normal')
    if (category === 'professional') return MASTER_VOCABULARY.filter((w) => w.category === 'professional')
    return MASTER_VOCABULARY
  },

  /**
   * Get distinct subcategories for a given category
   */
  getSubcategories(category = 'all') {
    const words = this.getWordsByCategory(category)
    const set = new Set()
    words.forEach((w) => {
      if (w.subcategory) set.add(w.subcategory)
    })
    return Array.from(set)
  },

  /**
   * Advanced query & filter words
   */
  queryWords({
    category = 'all',
    subcategory = '',
    search = '',
    difficulty = '',
    limit = 50,
    page = 1
  } = {}) {
    let results = this.getWordsByCategory(category)

    if (subcategory) {
      results = results.filter((w) => w.subcategory === subcategory)
    }

    if (difficulty) {
      results = results.filter((w) => w.difficulty === difficulty)
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase()
      results = results.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          (w.definition && w.definition.toLowerCase().includes(q)) ||
          (w.subcategory && w.subcategory.toLowerCase().includes(q)) ||
          (Array.isArray(w.synonyms) && w.synonyms.some((s) => String(s).toLowerCase().includes(q)))
      )
    }

    const total = results.length
    const startIndex = (page - 1) * limit
    const items = results.slice(startIndex, startIndex + limit)

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  },

  /**
   * Get daily review words for spaced repetition practice
   */
  getDailyReviewWords(category = 'normal', count = 4) {
    const pool = this.getWordsByCategory(category)
    // Deterministic selection based on day of year for stable daily lists
    const dayOfYear = Math.floor(
      (new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
    )
    const offset = (dayOfYear * 7) % Math.max(1, pool.length - count)
    return pool.slice(offset, offset + count)
  },

  /**
   * Get random words for quizzes or flashcards
   */
  getRandomWords(category = 'all', count = 5) {
    const pool = this.getWordsByCategory(category)
    const shuffled = [...pool].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  }
}

export default vocabDatabase
