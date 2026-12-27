import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import {
  db,
  hashPassword,
  verifyPassword,
  generateToken,
  sanitizeUser,
  touchStreak,
  evaluateAchievements,
  getAllAchievementsForUser,
  recordWordAttempt,
  todayDateStr,
  daysAgoStr
} from './db.js'
import {
  ADULT_DAILY_SENTENCES,
  ADULT_CONVERSATIONS,
  ADULT_GRAMMAR_EXERCISES,
  PRO_DAILY_SENTENCES,
  PRO_CONVERSATIONS,
  PRO_WRITING_EXERCISES,
  evaluateWritingSubmission
} from './contentData.js'
import { KIDS_WORDS } from '../src/data/kidsWordsData.js'
import { NORMAL_WORDS } from '../src/data/normalWordsData.js'
import { PROFESSIONAL_WORDS } from '../src/data/professionalWordsData.js'
import { enrichWord } from '../src/utils/wordUsageEnricher.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST_DIR = path.join(__dirname, '..', 'dist')
const PORT = Number(process.env.PORT || 5000)

// Build enriched word catalog once on startup (1,050 words total)
const ALL_WORDS = [
  ...KIDS_WORDS.map(enrichWord),
  ...NORMAL_WORDS.map(enrichWord),
  ...PROFESSIONAL_WORDS.map(enrichWord)
]
const WORD_MAP = new Map(ALL_WORDS.map((w) => [Number(w.id), w]))

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
}

// ---- HTTP Helpers ----
function sendJson(res, status, data) {
  const body = JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  })
  res.end(body)
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 2_000_000) {
        req.destroy()
        reject(new Error('Payload too large'))
      }
    })
    req.on('end', () => {
      if (!raw.trim()) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('Invalid JSON payload'))
      }
    })
    req.on('error', reject)
  })
}

function getAuthUser(req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  const token = header.slice(7).trim()
  if (!token) return null

  const session = db.prepare('SELECT token, user_id, expires_at FROM sessions WHERE token = ?').get(token)
  if (!session) return null
  if (new Date(session.expires_at) < new Date()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
    return null
  }
  const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(session.user_id)
  if (!userRow) return null
  return { token, row: userRow, user: sanitizeUser(userRow) }
}

function requireAuth(req, res) {
  const auth = getAuthUser(req)
  if (!auth) {
    sendJson(res, 401, { error: 'Authentication required. Please sign in.' })
    return null
  }
  return auth
}

function requirePersona(auth, allowedPersonas, res) {
  if (!allowedPersonas.includes(auth.user.persona)) {
    sendJson(res, 403, {
      error: `Access denied. This resource is not available for the "${auth.user.persona}" profile.`
    })
    return false
  }
  return true
}

function wordsByCategory(cat) {
  if (cat === 'kid') return ALL_WORDS.filter((w) => w.category === 'kid')
  if (cat === 'normal') return ALL_WORDS.filter((w) => w.category === 'normal')
  if (cat === 'professional') return ALL_WORDS.filter((w) => w.category === 'professional')
  return ALL_WORDS
}

function validatePasswordStrength(password) {
  if (!password || typeof password !== 'string') return 'Password is required.'
  if (password.length < 8) return 'Password must be at least 8 characters long.'
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Password must contain both letters and numbers.'
  }
  return null
}

function validateAgeForPersona(age, persona) {
  if (age === undefined || age === null || age === '') {
    if (persona === 'kid') return { error: 'Age is required for Kids accounts (ages 3–12).' }
    return { age: null }
  }
  const num = Number(age)
  if (!Number.isInteger(num) || num < 3 || num > 120) {
    return { error: 'Please enter a valid age between 3 and 120.' }
  }
  if (persona === 'kid' && (num < 3 || num > 12)) {
    return { error: 'Kids Mode is exclusively for ages 3 to 12. Please select Adults or Professionals Mode.' }
  }
  if (persona === 'normal' && num < 13) {
    return { error: 'Learners under 13 must use Kids Mode for a safe, age-appropriate experience.' }
  }
  if (persona === 'professional' && num < 16) {
    return { error: 'Professionals Mode requires learners to be at least 16 years old.' }
  }
  return { age: num }
}

// ---- Request Router ----
async function handleRequest(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    })
    return res.end()
  }

  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`)
  const pathname = parsedUrl.pathname
  const method = req.method || 'GET'

  try {
    // ------------------------------------------------------------------
    // HEALTH CHECK
    // ------------------------------------------------------------------
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, database: 'sqlite', totalWords: ALL_WORDS.length })
    }

    // ------------------------------------------------------------------
    // AUTH ROUTES
    // ------------------------------------------------------------------
    if (method === 'POST' && pathname === '/api/auth/register') {
      const body = await readJsonBody(req)
      const name = String(body.name || '').trim()
      const email = String(body.email || '').trim().toLowerCase()
      const password = String(body.password || '')
      const persona = ['kid', 'normal', 'professional'].includes(body.persona) ? body.persona : 'normal'

      if (!name || name.length < 2) {
        return sendJson(res, 400, { error: 'Please enter your name (at least 2 characters).' })
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' })
      }
      const pwErr = validatePasswordStrength(password)
      if (pwErr) {
        return sendJson(res, 400, { error: pwErr })
      }
      const ageCheck = validateAgeForPersona(body.age, persona)
      if (ageCheck.error) {
        return sendJson(res, 400, { error: ageCheck.error })
      }

      const existing = db.prepare('SELECT id FROM users WHERE LOWER(email) = ?').get(email)
      if (existing) {
        return sendJson(res, 409, { error: 'An account with this email already exists. Please sign in instead.' })
      }

      const id = `usr_${crypto.randomUUID().slice(0, 12)}`
      const { hash, salt } = hashPassword(password)
      const now = new Date().toISOString()
      const goals = Array.isArray(body.goals) ? body.goals : []
      const picturePin = Array.isArray(body.picturePin) ? body.picturePin : []
      const avatar = body.avatar || (persona === 'kid' ? '🌟' : name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase())
      const welcomeStars = persona === 'kid' ? 15 : 0

      db.prepare(`
        INSERT INTO users (
          id, name, email, password_hash, password_salt, persona, age, mascot_id,
          goals_json, picture_pin_json, learning_goal, current_level, department, organization, corporate_rank,
          stars, streak, last_active_date, avatar, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, name, email, hash, salt, persona, ageCheck.age,
        body.mascotId || 'sparky',
        JSON.stringify(goals),
        JSON.stringify(picturePin),
        body.learningGoal || 'Daily Fluency',
        body.currentLevel || (persona === 'kid' ? 'Explorer' : persona === 'professional' ? 'Director' : 'Intermediate'),
        body.department || (persona === 'professional' ? 'Executive & Leadership' : null),
        body.organization || (persona === 'professional' ? 'Enterprise Workspace' : null),
        body.corporateRank || null,
        welcomeStars, 1, todayDateStr(), avatar, now, now
      )

      evaluateAchievements(id)

      const token = generateToken()
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      db.prepare('INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
        .run(token, id, expiresAt, now)

      const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(id)
      return sendJson(res, 201, {
        token,
        expiresAt,
        user: sanitizeUser(userRow)
      })
    }

    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req)
      const email = String(body.email || '').trim().toLowerCase()
      const password = String(body.password || '')
      const rememberMe = body.rememberMe !== false

      if (!email || !password) {
        return sendJson(res, 400, { error: 'Please provide both email and password.' })
      }

      const userRow = db.prepare('SELECT * FROM users WHERE LOWER(email) = ?').get(email)
      if (!userRow || !verifyPassword(password, userRow.password_hash, userRow.password_salt)) {
        return sendJson(res, 401, { error: 'Invalid email or password. Please check your credentials and try again.' })
      }

      // If caller requested a specific persona portal and account is a kid, strictly block mismatch
      if (body.expectedPersona && body.expectedPersona !== userRow.persona && userRow.persona === 'kid') {
        return sendJson(res, 403, { error: 'Kids accounts can only access Kids Mode.' })
      }

      touchStreak(userRow.id)
      const token = generateToken()
      const ttlDays = rememberMe ? 30 : 1
      const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000).toISOString()
      db.prepare('INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
        .run(token, userRow.id, expiresAt, new Date().toISOString())

      const refreshed = db.prepare('SELECT * FROM users WHERE id = ?').get(userRow.id)
      return sendJson(res, 200, {
        token,
        expiresAt,
        user: sanitizeUser(refreshed)
      })
    }

    if (method === 'POST' && pathname === '/api/auth/logout') {
      const auth = getAuthUser(req)
      if (auth) {
        db.prepare('DELETE FROM sessions WHERE token = ?').run(auth.token)
      }
      return sendJson(res, 200, { ok: true, message: 'Signed out successfully.' })
    }

    if (method === 'GET' && pathname === '/api/auth/me') {
      const auth = requireAuth(req, res)
      if (!auth) return
      return sendJson(res, 200, { user: auth.user })
    }

    if (method === 'PATCH' && pathname === '/api/auth/profile') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const body = await readJsonBody(req)
      const current = auth.row

      let nextAge = current.age
      if (body.age !== undefined) {
        const ageCheck = validateAgeForPersona(body.age, current.persona)
        if (ageCheck.error) return sendJson(res, 400, { error: ageCheck.error })
        nextAge = ageCheck.age
      }

      const nextName = body.name ? String(body.name).trim() : current.name
      const nextMascot = body.mascotId || current.mascot_id
      const nextGoal = body.learningGoal || current.learning_goal
      const nextLevel = body.currentLevel || current.current_level
      const nextDept = body.department !== undefined ? body.department : current.department
      const nextOrg = body.organization !== undefined ? body.organization : current.organization
      const nextRank = body.corporateRank !== undefined ? body.corporateRank : current.corporate_rank
      const nextGoalsJson = Array.isArray(body.goals) ? JSON.stringify(body.goals) : current.goals_json

      db.prepare(`
        UPDATE users
        SET name = ?, age = ?, mascot_id = ?, learning_goal = ?, current_level = ?,
            department = ?, organization = ?, corporate_rank = ?, goals_json = ?, updated_at = ?
        WHERE id = ?
      `).run(
        nextName, nextAge, nextMascot, nextGoal, nextLevel,
        nextDept, nextOrg, nextRank, nextGoalsJson, new Date().toISOString(), current.id
      )

      const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(current.id)
      return sendJson(res, 200, { user: sanitizeUser(updated) })
    }

    // ------------------------------------------------------------------
    // VOCABULARY & WORD USAGE ENGINE ROUTES
    // ------------------------------------------------------------------
    if (method === 'GET' && pathname === '/api/vocab/stats') {
      return sendJson(res, 200, {
        totalWords: ALL_WORDS.length,
        kidsCount: KIDS_WORDS.length,
        normalCount: NORMAL_WORDS.length,
        professionalCount: PROFESSIONAL_WORDS.length,
        categories: [
          { id: 'kid', label: 'Kids Wonder Adventure', count: KIDS_WORDS.length, color: '#FF6B6B' },
          { id: 'normal', label: 'Everyday Adults & Fluency', count: NORMAL_WORDS.length, color: '#6366F1' },
          { id: 'professional', label: 'Executive & Enterprise Terms', count: PROFESSIONAL_WORDS.length, color: '#06B6D4' }
        ]
      })
    }

    if (method === 'GET' && pathname === '/api/vocab/subcategories') {
      const auth = getAuthUser(req)
      let cat = parsedUrl.searchParams.get('category') || 'all'
      if (auth?.user.persona === 'kid' && cat !== 'kid') {
        return sendJson(res, 403, { error: 'Kids accounts can only browse Kids vocabulary.' })
      }
      const list = wordsByCategory(cat)
      const subs = Array.from(new Set(list.map((w) => w.subcategory).filter(Boolean)))
      return sendJson(res, 200, { subcategories: subs })
    }

    if (method === 'GET' && pathname === '/api/vocab/words') {
      const auth = getAuthUser(req)
      const requestedCat = parsedUrl.searchParams.get('category') || 'all'
      if (auth?.user.persona === 'kid' && requestedCat !== 'kid') {
        return sendJson(res, 403, { error: 'Kids accounts are restricted to Kids Mode vocabulary.' })
      }

      const subcategory = parsedUrl.searchParams.get('subcategory') || ''
      const difficulty = parsedUrl.searchParams.get('difficulty') || ''
      const search = (parsedUrl.searchParams.get('search') || '').trim().toLowerCase()
      const page = Math.max(1, Number(parsedUrl.searchParams.get('page') || 1))
      const limit = Math.min(100, Math.max(1, Number(parsedUrl.searchParams.get('limit') || 24)))

      let results = wordsByCategory(requestedCat)
      if (subcategory) results = results.filter((w) => w.subcategory === subcategory)
      if (difficulty) results = results.filter((w) => w.difficulty === difficulty)
      if (search) {
        results = results.filter(
          (w) =>
            w.word.toLowerCase().includes(search) ||
            (w.meaning && w.meaning.toLowerCase().includes(search)) ||
            (w.subcategory && w.subcategory.toLowerCase().includes(search)) ||
            (Array.isArray(w.synonyms) && w.synonyms.some((s) => String(s).toLowerCase().includes(search)))
        )
      }

      const total = results.length
      const start = (page - 1) * limit
      const items = results.slice(start, start + limit)

      // Attach user's progress status if authenticated
      if (auth) {
        const progRows = db.prepare('SELECT word_id, status, interval_days, next_review_at, correct_count, incorrect_count FROM word_progress WHERE user_id = ?').all(auth.user.id)
        const progMap = new Map(progRows.map((p) => [p.word_id, p]))
        const enrichedItems = items.map((w) => ({
          ...w,
          userProgress: progMap.get(w.id) || null
        }))
        return sendJson(res, 200, { items: enrichedItems, total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) })
      }

      return sendJson(res, 200, { items, total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) })
    }

    if (method === 'GET' && pathname.startsWith('/api/vocab/words/')) {
      const id = Number(pathname.split('/').pop())
      const word = WORD_MAP.get(id)
      if (!word) return sendJson(res, 404, { error: 'Word not found.' })

      const auth = getAuthUser(req)
      if (auth?.user.persona === 'kid' && word.category !== 'kid') {
        return sendJson(res, 403, { error: 'Kids accounts can only view Kids vocabulary.' })
      }

      let userProgress = null
      if (auth) {
        userProgress = db.prepare('SELECT * FROM word_progress WHERE user_id = ? AND word_id = ?').get(auth.user.id, id) || null
      }
      return sendJson(res, 200, { word: { ...word, userProgress } })
    }

    if (method === 'GET' && pathname === '/api/vocab/daily') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const requestedCat = parsedUrl.searchParams.get('category') || auth.user.persona
      if (auth.user.persona === 'kid' && requestedCat !== 'kid') {
        return sendJson(res, 403, { error: 'Kids accounts can only access Kids daily words.' })
      }

      const pool = wordsByCategory(requestedCat)
      const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000)
      const count = Math.min(12, Math.max(1, Number(parsedUrl.searchParams.get('count') || 5)))
      const startOffset = (dayOfYear * 5) % Math.max(1, pool.length - count)
      const words = pool.slice(startOffset, startOffset + count)

      const today = todayDateStr()
      const completions = db.prepare('SELECT item_id FROM daily_completions WHERE user_id = ? AND date_str = ? AND item_type = ?')
        .all(auth.user.id, today, 'daily_word')
      const completedSet = new Set(completions.map((c) => Number(c.item_id)))

      return sendJson(res, 200, {
        date: today,
        wordOfTheDay: { ...words[0], completedToday: completedSet.has(words[0].id) },
        dailyWords: words.map((w) => ({ ...w, completedToday: completedSet.has(w.id) }))
      })
    }

    if (method === 'POST' && pathname === '/api/vocab/daily/complete') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const body = await readJsonBody(req)
      const wordId = Number(body.wordId)
      const word = WORD_MAP.get(wordId)
      if (!word) return sendJson(res, 404, { error: 'Word not found.' })
      if (auth.user.persona === 'kid' && word.category !== 'kid') {
        return sendJson(res, 403, { error: 'Access denied.' })
      }

      const today = todayDateStr()
      const now = new Date().toISOString()
      db.prepare('INSERT OR IGNORE INTO daily_completions (user_id, date_str, item_type, item_id, completed_at) VALUES (?, ?, ?, ?, ?)')
        .run(auth.user.id, today, 'daily_word', String(wordId), now)

      const prog = recordWordAttempt(auth.user.id, wordId, word.category, true, body.action || null)
      const updatedUser = sanitizeUser(db.prepare('SELECT * FROM users WHERE id = ?').get(auth.user.id))
      return sendJson(res, 200, { ok: true, progress: prog, user: updatedUser })
    }

    // ------------------------------------------------------------------
    // SMART REVISION (SRS) ROUTES
    // ------------------------------------------------------------------
    if (method === 'GET' && pathname === '/api/revision/queue') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const nowIso = new Date().toISOString()
      const rows = db.prepare(`
        SELECT * FROM word_progress
        WHERE user_id = ?
        ORDER BY next_review_at ASC
      `).all(auth.user.id)

      const enrichItem = (r) => {
        const w = WORD_MAP.get(Number(r.word_id))
        if (!w) return null
        return {
          ...w,
          progress: {
            status: r.status,
            correctCount: r.correct_count,
            incorrectCount: r.incorrect_count,
            intervalDays: r.interval_days,
            repetitions: r.repetitions,
            nextReviewAt: r.next_review_at,
            lastReviewedAt: r.last_reviewed_at,
            isDue: r.next_review_at <= nowIso && r.status !== 'mastered'
          }
        }
      }

      const items = rows.map(enrichItem).filter(Boolean)
      const due = items.filter((i) => i.progress.isDue || i.progress.status === 'difficult')
      const difficult = items.filter((i) => i.progress.status === 'difficult')
      const mastered = items.filter((i) => i.progress.status === 'mastered')
      const learning = items.filter((i) => i.progress.status === 'learning' || i.progress.status === 'review')

      // If user has very few practiced words, suggest fresh words from their profile to start learning
      const practicedIds = new Set(items.map((i) => i.id))
      const suggestions = wordsByCategory(auth.user.persona)
        .filter((w) => !practicedIds.has(w.id))
        .slice(0, 6)

      return sendJson(res, 200, {
        summary: {
          totalTracked: items.length,
          dueCount: due.length,
          difficultCount: difficult.length,
          masteredCount: mastered.length,
          learningCount: learning.length
        },
        due,
        difficult,
        learning,
        mastered,
        all: items,
        suggestions
      })
    }

    if (method === 'POST' && pathname === '/api/revision/attempt') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const body = await readJsonBody(req)
      const wordId = Number(body.wordId)
      const word = WORD_MAP.get(wordId)
      if (!word) return sendJson(res, 404, { error: 'Word not found.' })
      if (auth.user.persona === 'kid' && word.category !== 'kid') {
        return sendJson(res, 403, { error: 'Access denied.' })
      }

      const isCorrect = Boolean(body.isCorrect)
      const action = ['master', 'difficult'].includes(body.action) ? body.action : null
      const result = recordWordAttempt(auth.user.id, wordId, word.category, isCorrect, action)
      const updatedUser = sanitizeUser(db.prepare('SELECT * FROM users WHERE id = ?').get(auth.user.id))

      return sendJson(res, 200, { ok: true, result, user: updatedUser })
    }

    // ------------------------------------------------------------------
    // ACTIVITIES, GAMES & QUIZ ATTEMPTS
    // ------------------------------------------------------------------
    if (method === 'POST' && pathname === '/api/activities/attempt') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const body = await readJsonBody(req)

      const activityType = String(body.activityType || 'quiz').slice(0, 50)
      const activityId = String(body.activityId || '').slice(0, 80)
      const topic = String(body.topic || activityType).slice(0, 100)
      const score = Number(body.score || 0)
      const maxScore = Math.max(1, Number(body.maxScore || score || 1))
      const accuracy = Math.round(Math.min(100, Math.max(0, (score / maxScore) * 100)))
      const detailsJson = JSON.stringify(body.details || {})
      const now = new Date().toISOString()

      db.prepare(`
        INSERT INTO activity_attempts (user_id, activity_type, activity_id, category, topic, score, max_score, accuracy, details_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(auth.user.id, activityType, activityId, auth.user.persona, topic, score, maxScore, accuracy, detailsJson, now)

      // Update per-word progress if provided
      if (Array.isArray(body.wordResults)) {
        for (const wr of body.wordResults) {
          const wid = Number(wr.wordId)
          const w = WORD_MAP.get(wid)
          if (w && (auth.user.persona !== 'kid' || w.category === 'kid')) {
            recordWordAttempt(auth.user.id, wid, w.category, Boolean(wr.correct))
          }
        }
      }

      // Award stars/points
      const starsAwarded = Number(body.starsAwarded ?? Math.max(1, Math.round(accuracy / 25)))
      if (starsAwarded > 0) {
        db.prepare('UPDATE users SET stars = stars + ?, updated_at = ? WHERE id = ?')
          .run(starsAwarded, now, auth.user.id)
      }

      const streak = touchStreak(auth.user.id)
      const newlyUnlocked = evaluateAchievements(auth.user.id)
      const updatedUser = sanitizeUser(db.prepare('SELECT * FROM users WHERE id = ?').get(auth.user.id))

      return sendJson(res, 201, {
        ok: true,
        accuracy,
        starsAwarded,
        streak,
        newlyUnlocked,
        user: updatedUser
      })
    }

    if (method === 'GET' && pathname === '/api/activities/history') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const limit = Math.min(100, Math.max(1, Number(parsedUrl.searchParams.get('limit') || 25)))
      const rows = db.prepare(`
        SELECT id, activity_type, activity_id, category, topic, score, max_score, accuracy, created_at
        FROM activity_attempts
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT ?
      `).all(auth.user.id, limit)
      return sendJson(res, 200, { history: rows })
    }

    // ------------------------------------------------------------------
    // LEARNING CONTENT ROUTES (PROFILE-AUTHORIZED)
    // ------------------------------------------------------------------
    if (method === 'GET' && pathname === '/api/content/sentences') {
      const auth = requireAuth(req, res)
      if (!auth) return
      if (!requirePersona(auth, ['normal', 'professional'], res)) return

      const today = todayDateStr()
      const completedRows = db.prepare('SELECT item_id FROM daily_completions WHERE user_id = ? AND date_str = ? AND item_type = ?')
        .all(auth.user.id, today, 'daily_sentence')
      const completedSet = new Set(completedRows.map((c) => c.item_id))

      const items = (auth.user.persona === 'professional' ? PRO_DAILY_SENTENCES : ADULT_DAILY_SENTENCES)
        .map((s) => ({ ...s, completed: completedSet.has(s.id) }))

      return sendJson(res, 200, { persona: auth.user.persona, sentences: items })
    }

    if (method === 'GET' && pathname === '/api/content/conversations') {
      const auth = requireAuth(req, res)
      if (!auth) return
      if (!requirePersona(auth, ['normal', 'professional'], res)) return
      const list = auth.user.persona === 'professional' ? PRO_CONVERSATIONS : ADULT_CONVERSATIONS

      const completedRows = db.prepare('SELECT DISTINCT activity_id, MAX(accuracy) AS bestAccuracy FROM activity_attempts WHERE user_id = ? AND activity_type IN (?, ?) GROUP BY activity_id')
        .all(auth.user.id, 'conversation', 'pro_conversation')
      const bestMap = new Map(completedRows.map((r) => [r.activity_id, r.bestAccuracy]))

      return sendJson(res, 200, {
        conversations: list.map((c) => ({
          ...c,
          bestAccuracy: bestMap.has(c.id) ? bestMap.get(c.id) : null,
          completed: bestMap.has(c.id)
        }))
      })
    }

    if (method === 'GET' && pathname === '/api/content/grammar') {
      const auth = requireAuth(req, res)
      if (!auth) return
      if (!requirePersona(auth, ['normal', 'professional'], res)) return
      return sendJson(res, 200, { exercises: ADULT_GRAMMAR_EXERCISES })
    }

    if (method === 'GET' && pathname === '/api/content/writing') {
      const auth = requireAuth(req, res)
      if (!auth) return
      if (!requirePersona(auth, ['professional'], res)) return
      const submissions = db.prepare('SELECT id, exercise_id, title, score, grade, feedback_json, created_at FROM writing_submissions WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
        .all(auth.user.id)
        .map((r) => ({ ...r, feedback: JSON.parse(r.feedback_json || '[]') }))
      return sendJson(res, 200, { ...PRO_WRITING_EXERCISES, submissions })
    }

    if (method === 'POST' && pathname === '/api/content/writing/evaluate') {
      const auth = requireAuth(req, res)
      if (!auth) return
      if (!requirePersona(auth, ['professional'], res)) return
      const body = await readJsonBody(req)
      const exercise = PRO_WRITING_EXERCISES.emailExercises.find((e) => e.id === body.exerciseId)
      if (!exercise) return sendJson(res, 404, { error: 'Writing exercise not found.' })
      const content = String(body.content || '').trim()
      if (content.length < 15) {
        return sendJson(res, 400, { error: 'Please write at least a short email draft before submitting.' })
      }

      const evaluation = evaluateWritingSubmission(exercise, content)
      const now = new Date().toISOString()

      db.prepare(`
        INSERT INTO writing_submissions (user_id, exercise_id, title, content, score, grade, feedback_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(auth.user.id, exercise.id, exercise.title, content, evaluation.score, evaluation.grade, JSON.stringify(evaluation.feedback), now)

      db.prepare(`
        INSERT INTO activity_attempts (user_id, activity_type, activity_id, category, topic, score, max_score, accuracy, details_json, created_at)
        VALUES (?, 'writing', ?, 'professional', ?, ?, 100, ?, '{}', ?)
      `).run(auth.user.id, exercise.id, exercise.title, evaluation.score, evaluation.score, now)

      db.prepare('UPDATE users SET stars = stars + ?, updated_at = ? WHERE id = ?')
        .run(Math.max(2, Math.round(evaluation.score / 20)), now, auth.user.id)
      touchStreak(auth.user.id)
      const newlyUnlocked = evaluateAchievements(auth.user.id)
      const updatedUser = sanitizeUser(db.prepare('SELECT * FROM users WHERE id = ?').get(auth.user.id))

      return sendJson(res, 200, { ok: true, evaluation, newlyUnlocked, user: updatedUser })
    }

    if (method === 'POST' && pathname === '/api/content/daily-item/complete') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const body = await readJsonBody(req)
      const itemType = String(body.itemType || 'daily_sentence').slice(0, 40)
      const itemId = String(body.itemId || '').slice(0, 60)
      if (!itemId) return sendJson(res, 400, { error: 'itemId is required.' })

      const today = todayDateStr()
      const now = new Date().toISOString()
      const info = db.prepare('INSERT OR IGNORE INTO daily_completions (user_id, date_str, item_type, item_id, completed_at) VALUES (?, ?, ?, ?, ?)')
        .run(auth.user.id, today, itemType, itemId, now)

      if (info.changes > 0) {
        db.prepare('UPDATE users SET stars = stars + 2, updated_at = ? WHERE id = ?').run(now, auth.user.id)
      }
      touchStreak(auth.user.id)
      const newlyUnlocked = evaluateAchievements(auth.user.id)
      const updatedUser = sanitizeUser(db.prepare('SELECT * FROM users WHERE id = ?').get(auth.user.id))
      return sendJson(res, 200, { ok: true, newlyUnlocked, user: updatedUser })
    }

    // ------------------------------------------------------------------
    // PROGRESS INTELLIGENCE & ANALYTICS (100% SQL-AGGREGATED)
    // ------------------------------------------------------------------
    if (method === 'GET' && pathname === '/api/analytics/overview') {
      const auth = requireAuth(req, res)
      if (!auth) return
      const uid = auth.user.id

      const wpSummary = db.prepare(`
        SELECT
          COUNT(*) AS totalLearned,
          SUM(CASE WHEN status = 'mastered' THEN 1 ELSE 0 END) AS masteredCount,
          SUM(CASE WHEN status = 'difficult' THEN 1 ELSE 0 END) AS difficultCount,
          SUM(CASE WHEN status IN ('learning', 'review') THEN 1 ELSE 0 END) AS inProgressCount,
          SUM(CASE WHEN next_review_at <= ? AND status != 'mastered' THEN 1 ELSE 0 END) AS dueCount,
          COALESCE(SUM(correct_count), 0) AS wordCorrect,
          COALESCE(SUM(incorrect_count), 0) AS wordIncorrect
        FROM word_progress
        WHERE user_id = ?
      `).get(new Date().toISOString(), uid)

      const actSummary = db.prepare(`
        SELECT
          COUNT(*) AS totalActivities,
          COALESCE(AVG(accuracy), 0) AS avgAccuracy,
          COALESCE(MAX(accuracy), 0) AS bestAccuracy,
          COALESCE(SUM(score), 0) AS totalScore
        FROM activity_attempts
        WHERE user_id = ?
      `).get(uid)

      // Weekly 7-day activity chart
      const weeklyChart = []
      for (let i = 6; i >= 0; i--) {
        const dStr = daysAgoStr(i)
        const actRow = db.prepare(`
          SELECT COUNT(*) AS count, COALESCE(AVG(accuracy), 0) AS avgAcc
          FROM activity_attempts
          WHERE user_id = ? AND substr(created_at, 1, 10) = ?
        `).get(uid, dStr)
        const wordRow = db.prepare(`
          SELECT COUNT(*) AS count
          FROM word_progress
          WHERE user_id = ? AND substr(last_reviewed_at, 1, 10) = ?
        `).get(uid, dStr)
        const label = new Date(dStr + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short' })
        weeklyChart.push({
          date: dStr,
          label,
          activities: Number(actRow?.count || 0),
          words: Number(wordRow?.count || 0),
          accuracy: Math.round(Number(actRow?.avgAcc || 0))
        })
      }

      // Monthly 4-week overview
      const monthlyChart = []
      for (let w = 3; w >= 0; w--) {
        const start = daysAgoStr((w + 1) * 7 - 1)
        const end = daysAgoStr(w * 7)
        const actRow = db.prepare(`
          SELECT COUNT(*) AS count, COALESCE(AVG(accuracy), 0) AS avgAcc
          FROM activity_attempts
          WHERE user_id = ? AND substr(created_at, 1, 10) BETWEEN ? AND ?
        `).get(uid, start, end)
        const wordRow = db.prepare(`
          SELECT COUNT(*) AS count
          FROM word_progress
          WHERE user_id = ? AND substr(last_reviewed_at, 1, 10) BETWEEN ? AND ?
        `).get(uid, start, end)
        monthlyChart.push({
          weekLabel: w === 0 ? 'This Week' : `${w}w ago`,
          start,
          end,
          activities: Number(actRow?.count || 0),
          words: Number(wordRow?.count || 0),
          accuracy: Math.round(Number(actRow?.avgAcc || 0))
        })
      }

      // Weak vocabulary areas
      const difficultRows = db.prepare(`
        SELECT word_id, incorrect_count, correct_count, status
        FROM word_progress
        WHERE user_id = ? AND (status = 'difficult' OR incorrect_count > 0)
        ORDER BY incorrect_count DESC
        LIMIT 8
      `).all(uid)
      const weakWords = difficultRows
        .map((r) => {
          const w = WORD_MAP.get(Number(r.word_id))
          if (!w) return null
          return {
            id: w.id,
            word: w.word,
            subcategory: w.subcategory,
            incorrectCount: r.incorrect_count,
            correctCount: r.correct_count,
            status: r.status
          }
        })
        .filter(Boolean)

      const categoryPoolSize = wordsByCategory(auth.user.persona).length
      const totalLearned = Number(wpSummary?.totalLearned || 0)
      const masteredCount = Number(wpSummary?.masteredCount || 0)
      const dueCount = Number(wpSummary?.dueCount || 0)
      const difficultCount = Number(wpSummary?.difficultCount || 0)

      // Activity breakdown
      const activityBreakdown = db.prepare(`
        SELECT activity_type AS type, COUNT(*) AS count, ROUND(AVG(accuracy), 0) AS avgAccuracy
        FROM activity_attempts
        WHERE user_id = ?
        GROUP BY activity_type
        ORDER BY count DESC
      `).all(uid)

      // Revision recommendations derived from actual DB state
      const recommendations = []
      if (difficultCount > 0) {
        recommendations.push(`Review ${difficultCount} difficult word${difficultCount === 1 ? '' : 's'} in Smart Revision to boost retention.`)
      }
      if (dueCount > 0) {
        recommendations.push(`${dueCount} spaced-repetition word${dueCount === 1 ? ' is' : 's are'} due for review today.`)
      }
      if (Number(actSummary?.totalActivities || 0) === 0) {
        recommendations.push('Complete your first daily word and micro-quiz to start tracking accuracy trends.')
      }
      if (Number(actSummary?.avgAccuracy || 0) > 0 && Number(actSummary?.avgAccuracy || 0) < 75) {
        recommendations.push('Your recent quiz accuracy is below 75% — revisit meanings and examples before taking the next test.')
      }
      if (recommendations.length === 0) {
        recommendations.push('Great momentum! Learn 3 new words today to unlock your next mastery badge.')
      }

      const recentActivities = db.prepare(`
        SELECT id, activity_type, topic, score, max_score, accuracy, created_at
        FROM activity_attempts
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT 8
      `).all(uid)

      return sendJson(res, 200, {
        user: auth.user,
        summary: {
          totalWordsLearned: totalLearned,
          wordsMastered: masteredCount,
          difficultCount,
          inProgressCount: Number(wpSummary?.inProgressCount || 0),
          dueCount,
          categoryTotalWords: categoryPoolSize,
          masteryPercent: totalLearned > 0 ? Math.round((masteredCount / totalLearned) * 100) : 0,
          quizAccuracy: Math.round(Number(actSummary?.avgAccuracy || 0)),
          bestAccuracy: Math.round(Number(actSummary?.bestAccuracy || 0)),
          completedActivities: Number(actSummary?.totalActivities || 0),
          totalScore: Math.round(Number(actSummary?.totalScore || 0)),
          streak: auth.user.streak,
          stars: auth.user.stars
        },
        weeklyChart,
        monthlyChart,
        activityBreakdown,
        weakWords,
        recommendations,
        recentActivities,
        achievements: getAllAchievementsForUser(uid)
      })
    }

    // ------------------------------------------------------------------
    // NEWSLETTER
    // ------------------------------------------------------------------
    if (method === 'POST' && pathname === '/api/newsletter') {
      const body = await readJsonBody(req)
      const email = String(body.email || '').trim().toLowerCase()
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' })
      }
      const resInfo = db.prepare('INSERT OR IGNORE INTO newsletter_subscribers (email, subscribed_at) VALUES (?, ?)')
        .run(email, new Date().toISOString())
      if (resInfo.changes === 0) {
        return sendJson(res, 200, { ok: true, message: 'You are already subscribed to VocabBridge updates!' })
      }
      return sendJson(res, 201, { ok: true, message: 'Subscribed! Weekly vocabulary tips are on the way.' })
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: `API endpoint not found: ${method} ${pathname}` })
    }

    // Static fallback when dist/ is built
    if (fs.existsSync(DIST_DIR)) {
      let filePath = path.join(DIST_DIR, pathname === '/' ? 'index.html' : pathname)
      if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html')
      }
      const ext = path.extname(filePath).toLowerCase()
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
      return fs.createReadStream(filePath).pipe(res)
    }

    return sendJson(res, 404, { error: 'Not found' })
  } catch (err) {
    console.error('API Error:', err)
    return sendJson(res, 500, { error: err.message || 'Internal server error' })
  }
}

export default handleRequest

if (!process.env.VERCEL) {
  const server = http.createServer(handleRequest)
  server.listen(PORT, () => {
    console.log(`VocabBridge API Server running on http://localhost:${PORT} (SQLite DB ready, ${ALL_WORDS.length} words loaded)`)
  })
}
