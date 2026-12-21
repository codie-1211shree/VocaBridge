// Central Full-Stack Backend API Client
// Connects directly to the Node.js + SQLite REST API (/api/*) with Bearer Token Auth

import vocabDatabase from './vocabDatabase'

const TOKEN_KEY = 'vb_auth_token'
const SESSION_USER_KEY = 'vb_auth_user_cache'

function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {}
}

function setCachedUser(user) {
  try {
    if (user) {
      localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user))
      localStorage.setItem('active_persona', user.persona || 'normal')
    } else {
      localStorage.removeItem(SESSION_USER_KEY)
    }
  } catch {}
}

function getCachedUser() {
  try {
    const raw = localStorage.getItem(SESSION_USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

async function apiRequest(url, options = {}) {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  const res = await fetch(url, {
    ...options,
    headers
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}

// Pre-seeded demo credentials reference (UI display only; verified server-side via scrypt)
const DEMO_ACCOUNTS = [
  { email: 'leo@wonderkids.com', password: 'Password123!', persona: 'kid', label: 'Kid (Leo, Age 6)' },
  { email: 'emma.watson@gmail.com', password: 'Password123!', persona: 'normal', label: 'Adult (Emma)' },
  { email: 'sarah.lin@stripe.com', password: 'Password123!', persona: 'professional', label: 'Pro (Sarah Lin)' }
]

export const backendApi = {
  // --------------------------------------------------------------------------
  // AUTHENTICATION MODULE (Real SQLite + scrypt + Session Tokens)
  // --------------------------------------------------------------------------
  auth: {
    getToken,

    async login({ email, password, persona, rememberMe = true }) {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          expectedPersona: persona,
          rememberMe
        })
      })
      setToken(data.token)
      setCachedUser(data.user)
      return data
    },

    async signup(userData) {
      const data = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      })
      setToken(data.token)
      setCachedUser(data.user)
      return data
    },

    async fetchMe() {
      const token = getToken()
      if (!token) return null
      try {
        const data = await apiRequest('/api/auth/me')
        setCachedUser(data.user)
        return data.user
      } catch (err) {
        if (err.status === 401) {
          setToken('')
          setCachedUser(null)
          return null
        }
        throw err
      }
    },

    getCurrentSession() {
      const token = getToken()
      const user = getCachedUser()
      if (!token || !user) return null
      return { token, user }
    },

    async logout() {
      try {
        if (getToken()) {
          await apiRequest('/api/auth/logout', { method: 'POST' })
        }
      } catch {}
      setToken('')
      setCachedUser(null)
      localStorage.removeItem('wonderkids_profile')
      localStorage.removeItem('vocab_normal_profile')
      localStorage.removeItem('vocab_pro_profile')
      localStorage.removeItem('vocab_bridge_auth_session')
    },

    async updateProfile(updatedFields) {
      const data = await apiRequest('/api/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify(updatedFields)
      })
      setCachedUser(data.user)
      return data.user
    },

    getDemoAccounts() {
      return DEMO_ACCOUNTS
    }
  },

  // --------------------------------------------------------------------------
  // VOCABULARY & WORD USAGE ENGINE (1,050 Words)
  // --------------------------------------------------------------------------
  vocab: {
    getStats() {
      return vocabDatabase.getStats()
    },

    async fetchStats() {
      return apiRequest('/api/vocab/stats')
    },

    // Local fast query (used by public landing preview / instant modal fallback)
    getWords(params) {
      return vocabDatabase.queryWords(params)
    },

    async fetchWords(params = {}) {
      const qs = new URLSearchParams()
      if (params.category) qs.set('category', params.category)
      if (params.subcategory) qs.set('subcategory', params.subcategory)
      if (params.difficulty) qs.set('difficulty', params.difficulty)
      if (params.search) qs.set('search', params.search)
      if (params.page) qs.set('page', String(params.page))
      if (params.limit) qs.set('limit', String(params.limit))
      return apiRequest(`/api/vocab/words?${qs.toString()}`)
    },

    getWordById(id) {
      return vocabDatabase.getWordById(id)
    },

    async fetchWordById(id) {
      return apiRequest(`/api/vocab/words/${id}`)
    },

    getDailyReview(category, count) {
      return vocabDatabase.getDailyReviewWords(category, count)
    },

    async fetchDailyWords(category, count = 5) {
      const qs = new URLSearchParams()
      if (category) qs.set('category', category)
      if (count) qs.set('count', String(count))
      return apiRequest(`/api/vocab/daily?${qs.toString()}`)
    },

    async completeDailyWord(wordId, action = null) {
      const data = await apiRequest('/api/vocab/daily/complete', {
        method: 'POST',
        body: JSON.stringify({ wordId, action })
      })
      if (data.user) setCachedUser(data.user)
      return data
    },

    getRandomQuizWords(category, count) {
      return vocabDatabase.getRandomWords(category, count)
    },

    getSubcategories(category) {
      return vocabDatabase.getSubcategories(category)
    },

    async markWordMastered(_userId, wordId) {
      return backendApi.revision.submitAttempt(wordId, true, 'master')
    },

    async markWordDifficult(_userId, wordId) {
      return backendApi.revision.submitAttempt(wordId, false, 'difficult')
    },

    getUserProgress() {
      const u = getCachedUser()
      return {
        masteredCount: u?.wordsMastered || 0,
        difficultCount: u?.difficultWordsCount || 0,
        masteredIds: [],
        difficultIds: [],
        score: u?.stars || 0
      }
    }
  },

  // --------------------------------------------------------------------------
  // SMART REVISION (SM-2 Spaced Repetition)
  // --------------------------------------------------------------------------
  revision: {
    async getQueue() {
      return apiRequest('/api/revision/queue')
    },

    async submitAttempt(wordId, isCorrect, action = null) {
      const data = await apiRequest('/api/revision/attempt', {
        method: 'POST',
        body: JSON.stringify({ wordId, isCorrect, action })
      })
      if (data.user) setCachedUser(data.user)
      return data
    }
  },

  // --------------------------------------------------------------------------
  // ACTIVITIES, GAMES & QUIZZES
  // --------------------------------------------------------------------------
  activities: {
    async saveAttempt(payload) {
      const data = await apiRequest('/api/activities/attempt', {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      if (data.user) setCachedUser(data.user)
      return data
    },

    async getHistory(limit = 25) {
      return apiRequest(`/api/activities/history?limit=${limit}`)
    }
  },

  // --------------------------------------------------------------------------
  // PROFILE-SPECIFIC CONTENT (Sentences, Conversations, Grammar, Writing)
  // --------------------------------------------------------------------------
  content: {
    async getSentences() {
      return apiRequest('/api/content/sentences')
    },

    async getConversations() {
      return apiRequest('/api/content/conversations')
    },

    async getGrammar() {
      return apiRequest('/api/content/grammar')
    },

    async getWriting() {
      return apiRequest('/api/content/writing')
    },

    async evaluateWriting(exerciseId, content) {
      const data = await apiRequest('/api/content/writing/evaluate', {
        method: 'POST',
        body: JSON.stringify({ exerciseId, content })
      })
      if (data.user) setCachedUser(data.user)
      return data
    },

    async completeDailyItem(itemType, itemId) {
      const data = await apiRequest('/api/content/daily-item/complete', {
        method: 'POST',
        body: JSON.stringify({ itemType, itemId })
      })
      if (data.user) setCachedUser(data.user)
      return data
    }
  },

  // --------------------------------------------------------------------------
  // PROGRESS INTELLIGENCE & ANALYTICS
  // --------------------------------------------------------------------------
  analytics: {
    async getOverview() {
      return apiRequest('/api/analytics/overview')
    }
  },

  // --------------------------------------------------------------------------
  // NEWSLETTER
  // --------------------------------------------------------------------------
  newsletter: {
    async subscribe(email) {
      return apiRequest('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email })
      })
    }
  }
}

export default backendApi
