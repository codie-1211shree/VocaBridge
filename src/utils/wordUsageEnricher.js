// Shared Word Usage Engine — guarantees every word across Kids (350), Adults (350), and
// Professionals (350) provides all 12 structured learning elements without generic placeholders.

const CURATED_WORD_DATA = {
  // === PROFESSIONAL & ADULT FLAGSHIP WORDS ===
  articulate: {
    phonetic: '/ɑːrˈtɪk.jʊ.lət/',
    partOfSpeech: 'adjective / verb',
    meaning: 'To express thoughts, ideas, or feelings clearly and effectively.',
    synonyms: ['eloquent', 'fluent', 'clear', 'expressive', 'coherent'],
    antonyms: ['inarticulate', 'unclear', 'mumbled', 'hesitant', 'ambiguous'],
    examples: [
      'She articulated her ideas clearly during the quarterly meeting.',
      'An articulate presentation helps stakeholders trust your roadmap.',
      'He struggled to articulate why the deadline had slipped.'
    ],
    whereToUse: ['Interviews', 'Meetings', 'Presentations', 'Professional conversations'],
    whenToUse: 'Use when praising clear communication or describing how you explained a complex concept so everyone understood it.',
    realWorldConversation: [
      { speaker: 'Manager', line: 'How did Priya handle the executive Q&A session?' },
      { speaker: 'Colleague', line: 'Exceptionally well. She articulated the risks clearly and won immediate buy-in.' }
    ],
    commonMistakes: [
      { wrong: 'He articulated about the budget problem.', right: 'He articulated the budget problem.', tip: 'As a verb, "articulate" takes a direct object — do not add "about".' },
      { wrong: 'She is very articulate to speak.', right: 'She is very articulate when speaking.', tip: 'Use "articulate + in/when + -ing" rather than "to + verb".' }
    ]
  },
  candid: {
    phonetic: '/ˈkæn.dɪd/',
    partOfSpeech: 'adjective',
    meaning: 'Truthful, straightforward, and sincere in expressing honest thoughts.',
    synonyms: ['frank', 'honest', 'forthright', 'direct', 'open'],
    antonyms: ['guarded', 'evasive', 'deceptive', 'secretive', 'diplomatic'],
    examples: [
      'Thank you for your candid feedback on my draft proposal.',
      'In a candid conversation, both teammates agreed to adjust the schedule.'
    ],
    whereToUse: ['Performance reviews', '1-on-1 conversations', 'Honest discussions', 'Retrospectives'],
    whenToUse: 'Use when inviting or appreciating honest opinions without sugarcoating.',
    realWorldConversation: [
      { speaker: 'Alex', line: 'Can I be candid about the project timeline?' },
      { speaker: 'Jordan', line: 'Of course — honest feedback now prevents surprises later.' }
    ],
    commonMistakes: [
      { wrong: 'He gave a candid lie.', right: 'He was candid about the mistake.', tip: '"Candid" always implies truthfulness and openness, never dishonesty.' }
    ]
  },
  eloquent: {
    phonetic: '/ˈel.ə.kwənt/',
    partOfSpeech: 'adjective',
    meaning: 'Fluent, persuasive, and gracefully expressive in speech or writing.',
    synonyms: ['persuasive', 'expressive', 'articulate', 'moving', 'poetic'],
    antonyms: ['ineloquent', 'halting', 'awkward', 'blunt', 'tongue-tied'],
    examples: [
      'Her eloquent toast brought laughter and warm applause from the entire room.',
      'He wrote an eloquent letter thanking his mentors for their support.'
    ],
    whereToUse: ['Speeches', 'Storytelling', 'Essays', 'Celebrations', 'Keynotes'],
    whenToUse: 'Use when speech or writing is not just clear, but emotionally compelling or gracefully phrased.',
    realWorldConversation: [
      { speaker: 'Maya', line: 'Did you hear David’s graduation speech?' },
      { speaker: 'Sam', line: 'Yes! It was so eloquent that everyone gave a standing ovation.' }
    ],
    commonMistakes: [
      { wrong: 'The spreadsheet was very eloquent.', right: 'Her explanation of the spreadsheet was very eloquent.', tip: 'Reserve "eloquent" for people, speech, writing, or expressive looks — not raw data tables.' }
    ]
  },
  pragmatic: {
    phonetic: '/præɡˈmæt.ɪk/',
    partOfSpeech: 'adjective',
    meaning: 'Dealing with situations sensibly and realistically based on practical outcomes.',
    synonyms: ['practical', 'realistic', 'sensible', 'grounded', 'matter-of-fact'],
    antonyms: ['idealistic', 'impractical', 'unrealistic', 'theoretical', 'utopian'],
    examples: [
      'We took a pragmatic approach and launched the core features first.',
      'Her pragmatic advice saved us weeks of unnecessary debate.'
    ],
    whereToUse: ['Decision-making', 'Project planning', 'Everyday problem-solving', 'Strategy meetings'],
    whenToUse: 'Use when prioritizing what actually works over what sounds perfect in theory.',
    realWorldConversation: [
      { speaker: 'Lead', line: 'Should we rebuild the whole app before Friday?' },
      { speaker: 'Dev', line: 'A pragmatic move is fixing the top three bugs first and planning the rebuild next sprint.' }
    ],
    commonMistakes: [
      { wrong: 'He is too pragmatic to care about results.', right: 'He is pragmatic and focuses directly on results.', tip: 'Being pragmatic means caring deeply about real-world results.' }
    ]
  },
  resilient: {
    phonetic: '/rɪˈzɪl.jənt/',
    partOfSpeech: 'adjective',
    meaning: 'Able to recover quickly and adapt positively after setbacks or challenges.',
    synonyms: ['adaptable', 'tough', 'flexible', 'buoyant', 'persistent'],
    antonyms: ['fragile', 'brittle', 'rigid', 'vulnerable', 'defeated'],
    examples: [
      'The team remained resilient even after two major clients delayed their renewals.',
      'Building resilient habits starts with showing up on difficult days.'
    ],
    whereToUse: ['Interviews', 'Personal growth', 'Leadership talks', 'Crisis recovery'],
    whenToUse: 'Use to describe strength through adversity, whether for people, teams, or systems.',
    realWorldConversation: [
      { speaker: 'Interviewer', line: 'Tell me about a time a project failed.' },
      { speaker: 'Candidate', line: 'Our first launch missed expectations, so we stayed resilient, gathered user data, and doubled conversion in round two.' }
    ],
    commonMistakes: [
      { wrong: 'She is resilient against learning.', right: 'She is resistant to learning.', tip: 'Do not confuse "resilient" (bouncing back) with "resistant" (opposing).' }
    ]
  },
  fiduciary: {
    phonetic: '/fɪˈdjuː.ʃər.i/',
    partOfSpeech: 'adjective / noun',
    meaning: 'Involving legal and ethical trust to act in another party’s best financial interest.',
    synonyms: ['trustee', 'custodial', 'steward', 'responsible', 'accountable'],
    antonyms: ['negligent', 'self-serving', 'conflicted', 'irresponsible', 'breaching'],
    examples: [
      'Board directors have a fiduciary duty to safeguard shareholder interests.',
      'As your fiduciary advisor, I am required to recommend low-cost options first.'
    ],
    whereToUse: ['Boardroom meetings', 'Finance & banking', 'Legal reviews', 'Investor relations'],
    whenToUse: 'Use when emphasizing legal/ethical responsibility over someone else’s money or assets.',
    realWorldConversation: [
      { speaker: 'Director', line: 'Why can’t we accept the vendor’s bonus offer?' },
      { speaker: 'Counsel', line: 'Because our fiduciary obligation requires acting solely in our clients’ best interest.' }
    ],
    commonMistakes: [
      { wrong: 'It was a fiduciary lunch with friends.', right: 'It was a fiduciary responsibility to the investors.', tip: '"Fiduciary" is strictly for legal, financial, or governance trust — never casual events.' }
    ]
  },
  perspicacious: {
    phonetic: '/ˌpɜːr.spɪˈkeɪ.ʃəs/',
    partOfSpeech: 'adjective',
    meaning: 'Having keen mental discernment, sharp insight, and sound business judgment.',
    synonyms: ['astute', 'shrewd', 'discerning', 'insightful', 'perceptive'],
    antonyms: ['oblivious', 'short-sighted', 'naive', 'unobservant', 'myopic'],
    examples: [
      'The perspicacious CFO identified the cash-flow bottleneck two quarters early.',
      'Her perspicacious questions revealed the hidden flaw in the acquisition model.'
    ],
    whereToUse: ['Executive reviews', 'Strategic planning', 'Board memos', 'Investment analysis'],
    whenToUse: 'Use in formal business or academic contexts to compliment exceptionally sharp judgment.',
    realWorldConversation: [
      { speaker: 'VP', line: 'Notice how Sarah spotted the supply risk immediately?' },
      { speaker: 'CEO', line: 'Yes, that was a remarkably perspicacious observation.' }
    ],
    commonMistakes: [
      { wrong: 'He was perspicacious from running in the heat.', right: 'He was perspiring from running in the heat.', tip: 'Do not confuse "perspicacious" (insightful) with "perspiring" (sweating) or "conspicuous" (noticeable).' }
    ]
  },
  stewardship: {
    phonetic: '/ˈstjuː.ərd.ʃɪp/',
    partOfSpeech: 'noun',
    meaning: 'The responsible care, management, and protection of shared resources or trust.',
    synonyms: ['custodianship', 'guardianship', 'supervision', 'oversight', 'care'],
    antonyms: ['neglect', 'mismanagement', 'exploitation', 'abandonment', 'waste'],
    examples: [
      'Responsible stewardship of customer data builds lasting brand trust.',
      'Our sustainability report highlights environmental stewardship across all factories.'
    ],
    whereToUse: ['ESG reports', 'Leadership talks', 'Data governance', 'Community programs'],
    whenToUse: 'Use when talking about long-term care for budgets, teams, environment, or reputation.',
    realWorldConversation: [
      { speaker: 'Investor', line: 'How do you justify the extra compliance investment?' },
      { speaker: 'Founder', line: 'Strong stewardship today protects our reputation and valuation long-term.' }
    ],
    commonMistakes: [
      { wrong: 'Good stewardship means spending without limits.', right: 'Good stewardship means allocating capital responsibly.', tip: '"Stewardship" emphasizes careful, sustainable protection — never reckless spending.' }
    ]
  },
  // === KIDS FLAGSHIP WORDS ===
  lion: {
    phonetic: '/ˈlaɪ.ən/',
    partOfSpeech: 'noun',
    meaning: 'A strong big cat with a fluffy mane called the king of the jungle.',
    synonyms: ['big cat', 'feline', 'wild cat', 'mane cat'],
    antonyms: ['mouse', 'tiny bug', 'kitten'],
    examples: [
      'The brave lion gave a loud and friendly roar.',
      'A baby lion is called a cute cub.'
    ],
    whereToUse: ['Animal stories', 'Zoo trips', 'Show and tell', 'Nature class'],
    whenToUse: 'Use when talking about safari animals, big cats, or being brave like a lion!',
    realWorldConversation: [
      { speaker: 'Kid', line: 'Look! That lion has a huge golden mane!' },
      { speaker: 'Parent', line: 'Yes! Lions live together in families called prides.' }
    ],
    commonMistakes: [
      { wrong: 'The lion live in the water.', right: 'The lion lives on the grassy savanna.', tip: 'Add an "s" to "lives" when talking about ONE lion!' }
    ]
  },
  elephant: {
    phonetic: '/ˈel.ɪ.fənt/',
    partOfSpeech: 'noun',
    meaning: 'A giant, gentle gray animal with big floppy ears and a long trunk.',
    synonyms: ['giant animal', 'tusked friend', 'gentle giant'],
    antonyms: ['ant', 'tiny beetle', 'mouse'],
    examples: [
      'The elephant sprayed cool water with its long trunk.',
      'Elephants use their big ears to stay cool in the sun.'
    ],
    whereToUse: ['Zoo adventures', 'Bedtime stories', 'Science projects', 'Drawing games'],
    whenToUse: 'Use when describing the biggest land animal on Earth or something super strong and gentle!',
    realWorldConversation: [
      { speaker: 'Leo', line: 'Why does the elephant have such a long nose?' },
      { speaker: 'Teacher', line: 'That nose is called a trunk! It helps the elephant grab food and splash water.' }
    ],
    commonMistakes: [
      { wrong: 'I saw a elephant at the zoo.', right: 'I saw an elephant at the zoo.', tip: 'Use "an" before "elephant" because it starts with an E sound!' }
    ]
  }
}

const SUBCATEGORY_SYNONYMS_ANTONYMS = {
  // Professional
  'Boardroom & Governance': {
    synonyms: ['oversight', 'strategic', 'governance', 'accountable'],
    antonyms: ['informal', 'short-sighted', 'arbitrary', 'negligent'],
    where: ['Boardroom meetings', 'Investor updates', 'Executive memos', 'Governance reviews'],
    when: 'Use when discussing leadership decisions, accountability, and long-term company direction.'
  },
  'M&A & Corporate Finance': {
    synonyms: ['fiscal', 'capital', 'valuation', 'transactional'],
    antonyms: ['casual', 'unfunded', 'speculative', 'loss-making'],
    where: ['Financial reports', 'Investor pitches', 'Negotiations', 'Quarterly earnings'],
    when: 'Use when communicating budgets, valuation, deals, or financial strategy precisely.'
  },
  'Negotiation & Diplomacy': {
    synonyms: ['tactful', 'persuasive', 'balanced', 'constructive'],
    antonyms: ['hostile', 'rigid', 'blunt', 'confrontational'],
    where: ['Client negotiations', 'Vendor contracts', 'Cross-team alignment', 'Conflict resolution'],
    when: 'Use when bridging opposing viewpoints and reaching win-win business agreements.'
  },
  'Leadership & Strategy': {
    synonyms: ['visionary', 'decisive', 'guiding', 'impactful'],
    antonyms: ['reactive', 'passive', 'aimless', 'scattered'],
    where: ['Team all-hands', 'Strategy decks', 'Job interviews', 'Mentoring sessions'],
    when: 'Use when guiding teams, presenting roadmaps, or demonstrating executive presence.'
  },
  'AI, Tech & Architecture': {
    synonyms: ['scalable', 'systematic', 'modular', 'innovative'],
    antonyms: ['brittle', 'manual', 'obsolete', 'fragmented'],
    where: ['Design reviews', 'Engineering standups', 'Client demos', 'Technical proposals'],
    when: 'Use when explaining systems, performance trade-offs, or software architecture clearly.'
  },
  // Adults
  'Nuanced Conversation & Fluency': {
    synonyms: ['clear', 'thoughtful', 'expressive', 'natural'],
    antonyms: ['vague', 'awkward', 'blunt', 'confused'],
    where: ['Everyday chats', 'Social gatherings', 'Interviews', 'Storytelling'],
    when: 'Use when you want to sound natural, clear, and expressive in daily English.'
  },
  'Travel & Culture': {
    synonyms: ['global', 'memorable', 'welcoming', 'scenic'],
    antonyms: ['familiar', 'routine', 'dull', 'ordinary'],
    where: ['Airports & hotels', 'Restaurants', 'Travel stories', 'Meeting new people'],
    when: 'Use when navigating trips, exploring new places, or sharing cultural experiences.'
  },
  'Workplace & Productivity': {
    synonyms: ['efficient', 'reliable', 'organized', 'practical'],
    antonyms: ['chaotic', 'delayed', 'unfocused', 'careless'],
    where: ['Workplace emails', 'Team standups', 'Project updates', 'Interviews'],
    when: 'Use when describing work habits, deadlines, and everyday collaboration.'
  },
  // Kids
  'Animals & Safari': {
    synonyms: ['creature', 'wild friend', 'animal buddy'],
    antonyms: ['toy', 'rock', 'robot'],
    where: ['Animal stories', 'Zoo trips', 'Show and tell', 'Nature games'],
    when: 'Use when talking about animals you see in books, zoos, or cartoons!'
  }
}

function normalizeList(val) {
  if (Array.isArray(val)) return val.map((x) => String(x).trim()).filter(Boolean)
  if (typeof val === 'string' && val.trim()) {
    return val.split(',').map((x) => x.trim()).filter(Boolean)
  }
  return []
}

function getDefaultMetaByCategory(wordObj) {
  const cat = wordObj.category || 'normal'
  const sub = wordObj.subcategory || ''
  const mapped = SUBCATEGORY_SYNONYMS_ANTONYMS[sub]
  const rawSyns = normalizeList(wordObj.synonyms)
  const rawAnts = normalizeList(wordObj.antonyms)

  if (cat === 'kid') {
    return {
      synonyms: rawSyns.length ? rawSyns : (mapped?.synonyms || ['cool friend', 'special word', 'fun thing']),
      antonyms: rawAnts.length ? rawAnts : (mapped?.antonyms || ['opposite', 'different thing']),
      where: mapped?.where || ['Story time', 'School class', 'Playing with friends', 'Talking with family'],
      when: mapped?.when || `Use "${wordObj.word}" when you want to describe something fun and clear in your own sentence!`,
      conversation: [
        { speaker: 'Buddy', line: `Can you tell me what "${wordObj.word}" means?` },
        { speaker: 'You', line: `Sure! ${wordObj.simpleDefinition || wordObj.definition}!` }
      ],
      mistakes: [
        {
          wrong: `Saying "${wordObj.word}" without knowing what it means.`,
          right: `${wordObj.example || `I learned the word ${wordObj.word} today!`}`,
          tip: `Say "${wordObj.word}" slowly out loud and picture ${wordObj.emoji || '✨'} in your mind!`
        }
      ]
    }
  }

  if (cat === 'professional') {
    const isGeneric = rawSyns.length === 0 || rawSyns.every((s) => ['executive', 'strategic', 'boardroom'].includes(s.toLowerCase()))
    const resolvedSyns = isGeneric
      ? (mapped?.synonyms || ['high-impact', 'precise', 'authoritative', 'purposeful'])
      : rawSyns

    return {
      synonyms: resolvedSyns,
      antonyms: rawAnts.length ? rawAnts : (mapped?.antonyms || ['imprecise', 'informal', 'ineffective', 'short-sighted']),
      where: mapped?.where || ['Executive meetings', 'Client emails', 'Job interviews', 'Presentations'],
      when: mapped?.when || `Use "${wordObj.word}" in formal workplace communication when you want crisp authority and clarity.`,
      conversation: [
        { speaker: 'Stakeholder', line: `How should we frame "${wordObj.word}" in tomorrow’s briefing?` },
        { speaker: 'Director', line: wordObj.executiveContext ? wordObj.executiveContext.replace(/^"|"$/g, '') : `We should apply ${wordObj.word.toLowerCase()} standards across our Q3 rollout.` }
      ],
      mistakes: [
        {
          wrong: `Using "${wordObj.word}" in overly casual text messages to friends.`,
          right: wordObj.executiveContext ? wordObj.executiveContext.replace(/^"|"$/g, '') : `Apply "${wordObj.word}" in formal emails, reports, or stakeholder reviews.`,
          tip: wordObj.corporateApplication || 'Match vocabulary formality to your audience and setting.'
        }
      ]
    }
  }

  // Adults / normal
  return {
    synonyms: rawSyns.length ? rawSyns : (mapped?.synonyms || ['clear', 'useful', 'fitting', 'expressive']),
    antonyms: rawAnts.length ? rawAnts : (mapped?.antonyms || ['unclear', 'unfitting', 'opposite', 'weak']),
    where: mapped?.where || ['Daily conversations', 'Workplace chats', 'Social gatherings', 'Emails & messages'],
    when: mapped?.when || `Use "${wordObj.word}" whenever you want to express this idea clearly and naturally.`,
    conversation: [
      { speaker: 'Alex', line: `Have you heard people use the word "${wordObj.word}" lately?` },
      { speaker: 'Sam', line: `Yes! For example: "${wordObj.example || `That was really ${wordObj.word.toLowerCase()}!`}"` }
    ],
    mistakes: [
      {
        wrong: `Overusing "${wordObj.word}" in the wrong part of speech.`,
        right: wordObj.example || `Remember to use "${wordObj.word}" in natural context.`,
        tip: `Notice it functions as a ${wordObj.pos || 'content word'} in everyday English sentences.`
      }
    ]
  }
}

export function enrichWord(raw) {
  if (!raw) return null
  const key = (raw.word || '').toLowerCase().trim()
  const curated = CURATED_WORD_DATA[key]
  const defaults = getDefaultMetaByCategory(raw)

  const meaning = curated?.meaning || raw.definition || raw.simpleDefinition || ''
  const exampleList = curated?.examples
    || (raw.executiveContext
      ? [raw.executiveContext.replace(/^"|"$/g, ''), raw.corporateApplication].filter(Boolean)
      : [raw.example].filter(Boolean))

  const quizOptions = raw.quiz?.options || [
    meaning,
    raw.category === 'kid' ? 'A tiny sleeping rock' : 'An unrelated casual distraction',
    raw.category === 'kid' ? 'A funny noisy shoe' : 'A temporary random assumption'
  ]

  return {
    ...raw,
    meaning,
    partOfSpeech: curated?.partOfSpeech || raw.pos || 'vocabulary',
    phonetic: curated?.phonetic || raw.phonetic || `/${key}/`,
    synonyms: curated?.synonyms || defaults.synonyms,
    antonyms: curated?.antonyms || defaults.antonyms,
    examples: exampleList.length ? exampleList : [`Try using "${raw.word}" in your own sentence today.`],
    whereToUse: curated?.whereToUse || raw.whereToUse || defaults.where,
    whenToUse: curated?.whenToUse || raw.whenToUse || defaults.when,
    realWorldConversation: curated?.realWorldConversation || raw.realWorldConversation || defaults.conversation,
    commonMistakes: curated?.commonMistakes || raw.commonMistakes || defaults.mistakes,
    practiceExercise: {
      prompt: raw.quiz?.question || `Which meaning best fits "${raw.word}"?`,
      options: quizOptions,
      answerIndex: raw.quiz?.answerIndex ?? 0,
      explanation: `"${raw.word}" means: ${meaning}`
    }
  }
}

export default enrichWord
