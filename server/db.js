import { DatabaseSync } from 'node:sqlite'
import crypto from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { KIDS_WORDS } from '../src/data/kidsWordsData.js'
import { NORMAL_WORDS } from '../src/data/normalWordsData.js'
import { PROFESSIONAL_WORDS } from '../src/data/professionalWordsData.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = process.env.VERCEL
  ? '/tmp/vocabbridge.db'
  : path.join(__dirname, 'vocabbridge.db')

export const db = new DatabaseSync(DB_PATH)
db.exec('PRAGMA journal_mode = WAL;')
db.exec('PRAGMA foreign_keys = ON;')

// ---- Password Hashing (Node crypto scrypt) ----
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.scryptSync(password, salt, 64).toString('hex')
  return { hash, salt }
}

export function verifyPassword(password, storedHash, storedSalt) {
  if (!password || !storedHash || !storedSalt) return false
  const derived = crypto.scryptSync(password, storedSalt, 64)
  const storedBuf = Buffer.from(storedHash, 'hex')
  if (derived.length !== storedBuf.length) return false
  return crypto.timingSafeEqual(derived, storedBuf)
}

export function generateToken() {
  return `vb_${crypto.randomBytes(32).toString('hex')}`
}

export function todayDateStr() {
  return new Date().toISOString().slice(0, 10)
}

export function daysAgoStr(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

export function daysFromNowIso(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

// ---- Initialize Schema ----
export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      persona TEXT NOT NULL CHECK(persona IN ('kid', 'normal', 'professional')),
      age INTEGER,
      mascot_id TEXT DEFAULT 'sparky',
      goals_json TEXT DEFAULT '[]',
      picture_pin_json TEXT DEFAULT '[]',
      learning_goal TEXT DEFAULT 'Daily Fluency',
      current_level TEXT DEFAULT 'Intermediate',
      department TEXT,
      organization TEXT,
      corporate_rank TEXT,
      stars INTEGER DEFAULT 0,
      streak INTEGER DEFAULT 1,
      last_active_date TEXT,
      avatar TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS word_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      word_id INTEGER NOT NULL,
      category TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'learning' CHECK(status IN ('learning', 'review', 'mastered', 'difficult')),
      correct_count INTEGER NOT NULL DEFAULT 0,
      incorrect_count INTEGER NOT NULL DEFAULT 0,
      interval_days INTEGER NOT NULL DEFAULT 1,
      repetitions INTEGER NOT NULL DEFAULT 0,
      next_review_at TEXT NOT NULL,
      last_reviewed_at TEXT NOT NULL,
      UNIQUE(user_id, word_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activity_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      activity_type TEXT NOT NULL,
      activity_id TEXT,
      category TEXT,
      topic TEXT,
      score REAL NOT NULL DEFAULT 0,
      max_score REAL NOT NULL DEFAULT 0,
      accuracy REAL NOT NULL DEFAULT 0,
      details_json TEXT DEFAULT '{}',
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS daily_completions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      date_str TEXT NOT NULL,
      item_type TEXT NOT NULL,
      item_id TEXT NOT NULL,
      completed_at TEXT NOT NULL,
      UNIQUE(user_id, date_str, item_type, item_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      badge_id TEXT NOT NULL,
      title TEXT NOT NULL,
      emoji TEXT NOT NULL,
      description TEXT NOT NULL,
      unlocked_at TEXT NOT NULL,
      UNIQUE(user_id, badge_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS writing_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      exercise_id TEXT NOT NULL,
      title TEXT,
      content TEXT NOT NULL,
      score INTEGER NOT NULL,
      grade TEXT NOT NULL,
      feedback_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      subscribed_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_word_progress_user ON word_progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_activity_user_date ON activity_attempts(user_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_daily_user_date ON daily_completions(user_id, date_str);
  `)
}

// ---- Sanitize User Row (never expose password hash or salt) ----
export function sanitizeUser(row) {
  if (!row) return null
  let goals = []
  let picturePin = []
  try { goals = JSON.parse(row.goals_json || '[]') } catch { goals = [] }
  try { picturePin = JSON.parse(row.picture_pin_json || '[]') } catch { picturePin = [] }

  const statsRow = db.prepare(`
    SELECT
      COUNT(*) AS totalLearned,
      SUM(CASE WHEN status = 'mastered' THEN 1 ELSE 0 END) AS masteredCount,
      SUM(CASE WHEN status = 'difficult' THEN 1 ELSE 0 END) AS difficultCount
    FROM word_progress
    WHERE user_id = ?
  `).get(row.id)

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    persona: row.persona,
    age: row.age,
    mascotId: row.mascot_id || 'sparky',
    goals,
    picturePin,
    learningGoal: row.learning_goal || 'Daily Fluency',
    currentLevel: row.current_level || 'Intermediate',
    department: row.department || (row.persona === 'professional' ? 'Executive & Strategy' : null),
    organization: row.organization || (row.persona === 'professional' ? 'Enterprise Workspace' : null),
    corporateRank: row.corporate_rank || null,
    role: row.corporate_rank || row.department || null,
    stars: row.stars || 0,
    streak: row.streak || 1,
    lastActiveDate: row.last_active_date,
    avatar: row.avatar || (row.name ? row.name.charAt(0).toUpperCase() : 'U'),
    wordsLearned: Number(statsRow?.totalLearned || 0),
    wordsMastered: Number(statsRow?.masteredCount || 0),
    difficultWordsCount: Number(statsRow?.difficultCount || 0),
    createdAt: row.created_at
  }
}

// ---- Update User Streak on Daily Learning Activity ----
export function touchStreak(userId) {
  const row = db.prepare('SELECT streak, last_active_date FROM users WHERE id = ?').get(userId)
  if (!row) return 1
  const today = todayDateStr()
  const yesterday = daysAgoStr(1)

  if (row.last_active_date === today) {
    return row.streak || 1
  }

  let nextStreak = 1
  if (row.last_active_date === yesterday) {
    nextStreak = (row.streak || 1) + 1
  }

  db.prepare('UPDATE users SET streak = ?, last_active_date = ?, updated_at = ? WHERE id = ?')
    .run(nextStreak, today, new Date().toISOString(), userId)
  return nextStreak
}

// ---- Check & Unlock Achievements Based on Real DB Stats ----
const ACHIEVEMENT_DEFS = [
  { id: 'welcome', title: 'Explorer Pioneer', emoji: '🌟', desc: 'Created your VocabBridge learning account', check: () => true },
  { id: 'first_word', title: 'First Word Spark', emoji: '📖', desc: 'Learned your very first word', check: (s) => s.wordsLearned >= 1 },
  { id: 'word_collector', title: 'Word Collector', emoji: '💎', desc: 'Practiced or learned 5+ vocabulary words', check: (s) => s.wordsLearned >= 5 },
  { id: 'master_10', title: 'Mastery Rising', emoji: '🏅', desc: 'Mastered 3+ words completely', check: (s) => s.wordsMastered >= 3 },
  { id: 'first_game', title: 'Quiz Champion', emoji: '🎮', desc: 'Completed your first quiz, game, or drill', check: (s) => s.activitiesCount >= 1 },
  { id: 'five_activities', title: 'Dedicated Learner', emoji: '🔥', desc: 'Completed 5+ learning activities', check: (s) => s.activitiesCount >= 5 },
  { id: 'sharpshooter', title: 'Sharp Shooter', emoji: '🎯', desc: 'Achieved 80%+ score in an activity', check: (s) => s.bestAccuracy >= 80 },
  { id: 'star_25', title: 'Shining Star', emoji: '⭐', desc: 'Collected 25+ stars or XP points', check: (s) => s.stars >= 25 },
  { id: 'star_50', title: 'Superstar Hero', emoji: '👑', desc: 'Collected 50+ stars or XP points', check: (s) => s.stars >= 50 },
  { id: 'streak_3', title: '3-Day Streak', emoji: '⚡', desc: 'Practiced consistently for 3+ days', check: (s) => s.streak >= 3 },
  { id: 'speaker', title: 'Confident Communicator', emoji: '🗣️', desc: 'Completed a conversation practice scenario', check: (s) => s.conversationsCount >= 1 },
  { id: 'writer', title: 'Executive Writer', emoji: '✍️', desc: 'Submitted a professional writing exercise', check: (s) => s.writingCount >= 1 }
]

export function evaluateAchievements(userId) {
  const userRow = db.prepare('SELECT stars, streak FROM users WHERE id = ?').get(userId)
  if (!userRow) return []

  const wp = db.prepare(`
    SELECT
      COUNT(*) AS wordsLearned,
      SUM(CASE WHEN status = 'mastered' THEN 1 ELSE 0 END) AS wordsMastered
    FROM word_progress WHERE user_id = ?
  `).get(userId)

  const act = db.prepare(`
    SELECT
      COUNT(*) AS activitiesCount,
      MAX(accuracy) AS bestAccuracy,
      SUM(CASE WHEN activity_type IN ('conversation', 'pro_conversation') THEN 1 ELSE 0 END) AS conversationsCount,
      SUM(CASE WHEN activity_type = 'writing' THEN 1 ELSE 0 END) AS writingCount
    FROM activity_attempts WHERE user_id = ?
  `).get(userId)

  const stats = {
    stars: userRow.stars || 0,
    streak: userRow.streak || 1,
    wordsLearned: Number(wp?.wordsLearned || 0),
    wordsMastered: Number(wp?.wordsMastered || 0),
    activitiesCount: Number(act?.activitiesCount || 0),
    bestAccuracy: Number(act?.bestAccuracy || 0),
    conversationsCount: Number(act?.conversationsCount || 0),
    writingCount: Number(act?.writingCount || 0)
  }

  const existingRows = db.prepare('SELECT badge_id FROM achievements WHERE user_id = ?').all(userId)
  const existingSet = new Set(existingRows.map((r) => r.badge_id))
  const newlyUnlocked = []
  const now = new Date().toISOString()

  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO achievements (user_id, badge_id, title, emoji, description, unlocked_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `)

  for (const def of ACHIEVEMENT_DEFS) {
    if (!existingSet.has(def.id) && def.check(stats)) {
      insertStmt.run(userId, def.id, def.title, def.emoji, def.desc, now)
      newlyUnlocked.push({ badgeId: def.id, title: def.title, emoji: def.emoji, description: def.desc, unlockedAt: now })
    }
  }

  return newlyUnlocked
}

export function getAllAchievementsForUser(userId) {
  const unlockedRows = db.prepare('SELECT badge_id, unlocked_at FROM achievements WHERE user_id = ?').all(userId)
  const unlockedMap = new Map(unlockedRows.map((r) => [r.badge_id, r.unlocked_at]))
  return ACHIEVEMENT_DEFS.map((def) => ({
    badgeId: def.id,
    title: def.title,
    emoji: def.emoji,
    description: def.desc,
    unlocked: unlockedMap.has(def.id),
    unlockedAt: unlockedMap.get(def.id) || null
  }))
}

// ---- Spaced Repetition (SM-2 Inspired Progressive Intervals) ----
const SRS_INTERVALS = [1, 3, 7, 14, 30, 60]

export function recordWordAttempt(userId, wordId, category, isCorrect, action = null) {
  const now = new Date().toISOString()
  const existing = db.prepare('SELECT * FROM word_progress WHERE user_id = ? AND word_id = ?').get(userId, wordId)

  let status = 'learning'
  let correctCount = existing?.correct_count || 0
  let incorrectCount = existing?.incorrect_count || 0
  let repetitions = existing?.repetitions || 0
  let intervalDays = existing?.interval_days || 1

  if (action === 'master') {
    status = 'mastered'
    correctCount += 1
    repetitions = Math.max(repetitions + 1, 4)
    intervalDays = 30
  } else if (action === 'difficult') {
    status = 'difficult'
    incorrectCount += 1
    repetitions = 0
    intervalDays = 1
  } else if (isCorrect) {
    correctCount += 1
    repetitions += 1
    intervalDays = SRS_INTERVALS[Math.min(repetitions - 1, SRS_INTERVALS.length - 1)]
    status = repetitions >= 3 ? 'mastered' : 'review'
  } else {
    incorrectCount += 1
    repetitions = 0
    intervalDays = 1
    status = 'difficult'
  }

  const nextReviewAt = daysFromNowIso(intervalDays)

  if (existing) {
    db.prepare(`
      UPDATE word_progress
      SET status = ?, correct_count = ?, incorrect_count = ?, interval_days = ?, repetitions = ?, next_review_at = ?, last_reviewed_at = ?
      WHERE user_id = ? AND word_id = ?
    `).run(status, correctCount, incorrectCount, intervalDays, repetitions, nextReviewAt, now, userId, wordId)
  } else {
    db.prepare(`
      INSERT INTO word_progress (user_id, word_id, category, status, correct_count, incorrect_count, interval_days, repetitions, next_review_at, last_reviewed_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(userId, wordId, category, status, correctCount, incorrectCount, intervalDays, repetitions, nextReviewAt, now)
  }

  // Award stars/XP on correct or mastered
  if (action === 'master' || isCorrect) {
    db.prepare('UPDATE users SET stars = stars + ?, updated_at = ? WHERE id = ?')
      .run(action === 'master' ? 5 : 2, now, userId)
  }
  touchStreak(userId)
  const newlyUnlocked = evaluateAchievements(userId)

  return {
    wordId,
    category,
    status,
    correctCount,
    incorrectCount,
    intervalDays,
    repetitions,
    nextReviewAt,
    lastReviewedAt: now,
    newlyUnlocked
  }
}

// ---- Seed Demo Users (with real scrypt password hashes) ----
export function seedDemoUsers() {
  const existingCount = db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt
  if (existingCount > 0) return

  const now = new Date().toISOString()
  const { hash, salt } = hashPassword('Password123!')

  const insertUser = db.prepare(`
    INSERT INTO users (
      id, name, email, password_hash, password_salt, persona, age, mascot_id,
      goals_json, learning_goal, current_level, department, organization, corporate_rank,
      stars, streak, last_active_date, avatar, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  insertUser.run(
    'user_kid_01', 'Leo Explorer', 'leo@wonderkids.com', hash, salt, 'kid', 6, 'sparky',
    JSON.stringify(['reading', 'math', 'art']), 'Fun Vocabulary & Stories', 'Curious Explorers',
    null, null, null, 38, 4, todayDateStr(), '🦁', daysAgoStr(14) + 'T10:00:00.000Z', now
  )
  insertUser.run(
    'user_adult_01', 'Emma Watson', 'emma.watson@gmail.com', hash, salt, 'normal', 27, 'sparky',
    JSON.stringify(['daily', 'travel']), 'Daily Fluency', 'Intermediate',
    null, null, null, 64, 6, todayDateStr(), 'EW', daysAgoStr(25) + 'T10:00:00.000Z', now
  )
  insertUser.run(
    'user_pro_01', 'Sarah Lin', 'sarah.lin@stripe.com', hash, salt, 'professional', 34, 'sparky',
    JSON.stringify(['executive', 'negotiation']), 'Executive Impact', 'Director',
    'Executive & Leadership', 'Stripe, Inc.', 'VP of Strategy & Operations',
    92, 9, todayDateStr(), 'SL', daysAgoStr(30) + 'T08:30:00.000Z', now
  )

  // Seed authentic starter progress rows for the 3 demo accounts so charts & SRS work immediately
  const seedWord = db.prepare(`
    INSERT INTO word_progress (user_id, word_id, category, status, correct_count, incorrect_count, interval_days, repetitions, next_review_at, last_reviewed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  // Kid words (ids from KIDS_WORDS)
  KIDS_WORDS.slice(0, 6).forEach((w, i) => {
    const status = i < 3 ? 'mastered' : i === 3 ? 'difficult' : 'review'
    const due = i >= 3 ? daysAgoStr(1) + 'T09:00:00.000Z' : daysFromNowIso(7)
    seedWord.run('user_kid_01', w.id, 'kid', status, i < 3 ? 3 : 1, i === 3 ? 2 : 0, i < 3 ? 7 : 1, i < 3 ? 3 : 0, due, daysAgoStr(i % 5) + 'T12:00:00.000Z')
  })

  // Adult words
  NORMAL_WORDS.slice(0, 8).forEach((w, i) => {
    const status = i < 4 ? 'mastered' : i < 6 ? 'difficult' : 'review'
    const due = i >= 4 ? daysAgoStr(1) + 'T09:00:00.000Z' : daysFromNowIso(14)
    seedWord.run('user_adult_01', w.id, 'normal', status, i < 4 ? 4 : 1, i === 4 || i === 5 ? 2 : 0, i < 4 ? 14 : 1, i < 4 ? 4 : 1, due, daysAgoStr(i % 6) + 'T12:00:00.000Z')
  })

  // Pro words
  PROFESSIONAL_WORDS.slice(0, 8).forEach((w, i) => {
    const status = i < 5 ? 'mastered' : i === 5 ? 'difficult' : 'review'
    const due = i >= 5 ? daysAgoStr(1) + 'T09:00:00.000Z' : daysFromNowIso(14)
    seedWord.run('user_pro_01', w.id, 'professional', status, i < 5 ? 4 : 1, i === 5 ? 2 : 0, i < 5 ? 14 : 1, i < 5 ? 4 : 1, due, daysAgoStr(i % 6) + 'T12:00:00.000Z')
  })

  const seedAct = db.prepare(`
    INSERT INTO activity_attempts (user_id, activity_type, activity_id, category, topic, score, max_score, accuracy, details_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  // Demo activity history spread over last 14 days for real charts
  ;[
    ['user_kid_01', 'word_matching', 'wm-1', 'kid', 'Word Matching', 4, 5, 80, 6],
    ['user_kid_01', 'spelling_challenge', 'sc-1', 'kid', 'Spelling Challenge', 5, 5, 100, 4],
    ['user_kid_01', 'picture_quiz', 'pq-1', 'kid', 'Picture Quiz', 4, 5, 80, 2],
    ['user_kid_01', 'daily_quiz', 'dq-1', 'kid', 'Daily Quiz', 5, 5, 100, 0],

    ['user_adult_01', 'grammar', 'gram-set-1', 'normal', 'Grammar Practice', 6, 8, 75, 10],
    ['user_adult_01', 'conversation', 'conv-shopping', 'normal', 'Shopping', 27, 30, 90, 6],
    ['user_adult_01', 'conversation', 'conv-travelling', 'normal', 'Travelling', 24, 30, 80, 3],
    ['user_adult_01', 'daily_quiz', 'adq-1', 'normal', 'Assessment Quiz', 4, 5, 80, 1],
    ['user_adult_01', 'daily_quiz', 'adq-2', 'normal', 'Vocabulary Drill', 5, 5, 100, 0],

    ['user_pro_01', 'pro_conversation', 'pconv-interview', 'professional', 'Job Interviews', 18, 20, 90, 12],
    ['user_pro_01', 'writing', 'we-1', 'professional', 'Executive Email', 86, 100, 86, 7],
    ['user_pro_01', 'pro_conversation', 'pconv-negotiation', 'professional', 'Negotiations', 20, 20, 100, 4],
    ['user_pro_01', 'daily_quiz', 'pdq-1', 'professional', 'Executive Test', 4, 5, 80, 2],
    ['user_pro_01', 'daily_quiz', 'pdq-2', 'professional', 'Governance Drill', 5, 5, 100, 0]
  ].forEach(([uid, type, aid, cat, topic, sc, max, acc, dAgo]) => {
    seedAct.run(uid, type, aid, cat, topic, sc, max, acc, '{}', daysAgoStr(dAgo) + 'T14:30:00.000Z')
  })

  evaluateAchievements('user_kid_01')
  evaluateAchievements('user_adult_01')
  evaluateAchievements('user_pro_01')
}

initSchema()
seedDemoUsers()
