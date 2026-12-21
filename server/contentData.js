// Profile-Specific Structured Learning Content for Adults and Professionals
// Served via authenticated & profile-authorized backend API endpoints

export const ADULT_DAILY_SENTENCES = [
  {
    id: 'as-1',
    category: 'Everyday Conversation',
    sentence: 'Could you walk me through how this works?',
    meaning: 'Politely asks someone to explain something step by step.',
    context: 'Useful when learning a new process, app, recipe, or policy.',
    formal: 'Would you be able to guide me through this procedure step by step?',
    informal: 'Can you show me how this works?',
    focusWord: 'walk through'
  },
  {
    id: 'as-2',
    category: 'Social & Opinions',
    sentence: 'I see where you are coming from, though I feel slightly differently.',
    meaning: 'Shows respect for another person’s viewpoint while politely disagreeing.',
    context: 'Great for friendly debates, family decisions, or team chats.',
    formal: 'I appreciate your perspective; however, I hold a different view on this matter.',
    informal: 'I get what you mean, but I see it another way.',
    focusWord: 'perspective'
  },
  {
    id: 'as-3',
    category: 'Polite Requests',
    sentence: 'I really appreciate you taking the time to help me out.',
    meaning: 'Warmly thanks someone for their effort and time.',
    context: 'Use after a favor, advice session, or helpful call.',
    formal: 'I sincerely appreciate your time and assistance with this matter.',
    informal: 'Thanks so much for helping me out!',
    focusWord: 'appreciate'
  },
  {
    id: 'as-4',
    category: 'Travel & Dining',
    sentence: 'Excuse me, could we get a table closer to the window if one is available?',
    meaning: 'Politely asks restaurant staff for a seating preference.',
    context: 'Ideal when arriving at a café, bistro, or hotel restaurant.',
    formal: 'Pardon me, might we be seated near the window should a table become available?',
    informal: 'Hey, any chance we could sit by the window?',
    focusWord: 'available'
  },
  {
    id: 'as-5',
    category: 'Everyday Clarity',
    sentence: 'Just to make sure we are on the same page, we are meeting at six, right?',
    meaning: 'Confirms a shared plan so there are no misunderstandings.',
    context: 'Use when finalizing schedules, errands, or group plans.',
    formal: 'To confirm our mutual understanding, the meeting is scheduled for 6:00 PM, correct?',
    informal: 'Just checking — we’re still on for six, right?',
    focusWord: 'confirm'
  },
  {
    id: 'as-6',
    category: 'Problem Solving',
    sentence: 'Let’s take a step back and look at the bigger picture.',
    meaning: 'Suggests pausing to think about the overall situation instead of tiny details.',
    context: 'Helpful when stressed or stuck arguing over small choices.',
    formal: 'Perhaps we should reassess the broader context before proceeding.',
    informal: 'Let’s pause and look at the whole situation.',
    focusWord: 'bigger picture'
  },
  {
    id: 'as-7',
    category: 'Time & Availability',
    sentence: 'I have a packed schedule this week, so let’s aim for next Tuesday.',
    meaning: 'Politely declines an immediate meetup while offering a clear alternative.',
    context: 'Useful with friends, neighbors, or appointments.',
    formal: 'My calendar is fully committed this week; would next Tuesday suit you?',
    informal: 'This week is crazy for me — how about next Tuesday?',
    focusWord: 'schedule'
  },
  {
    id: 'as-8',
    category: 'Daily Gratitude',
    sentence: 'That completely slipped my mind — thank you for the gentle reminder!',
    meaning: 'Honestly admits forgetting something while staying friendly and grateful.',
    context: 'Use when someone reminds you about a task, bill, or birthday.',
    formal: 'That had inadvertently escaped my attention; thank you for the prompt reminder.',
    informal: 'Oops, I totally forgot — thanks for reminding me!',
    focusWord: 'reminder'
  }
]

// ALL 8 REQUIRED ADULT CONVERSATION TOPICS
export const ADULT_CONVERSATIONS = [
  {
    id: 'conv-shopping',
    topic: 'Shopping',
    icon: '🛍️',
    level: 'Beginner–Intermediate',
    description: 'Ask about sizes, prices, discounts, and return policies naturally.',
    steps: [
      {
        speaker: 'Store Clerk',
        line: 'Hi there! Welcome in. Are you looking for anything specific today?',
        options: [
          { text: 'Yes, I’m looking for a warm jacket in medium. Do you have this in navy blue?', score: 10, feedback: 'Natural, polite, and specific! The clerk immediately knows how to help.' },
          { text: 'Jacket. Blue. Give me.', score: 2, feedback: 'Too blunt! Adding polite framing like "I’m looking for..." makes conversation friendly.' },
          { text: 'I might purchase an outer garment of moderate dimension.', score: 5, feedback: 'Grammatically fine, but overly formal for a retail store.' }
        ]
      },
      {
        speaker: 'Store Clerk',
        line: 'Let me check — yes, we have one navy medium left! Would you like to try it on?',
        options: [
          { text: 'That would be great! Also, what is your return policy just in case?', score: 10, feedback: 'Smart and courteous follow-up question!' },
          { text: 'No return?', score: 3, feedback: 'Too short. Use a complete polite question like "What is your return policy?"' },
          { text: 'Give it free please.', score: 0, feedback: 'That sounds awkward and rude in everyday shopping.' }
        ]
      },
      {
        speaker: 'Store Clerk',
        line: 'You have 30 days for a full refund with the receipt. The fitting rooms are right behind you.',
        options: [
          { text: 'Wonderful, thank you so much for your help!', score: 10, feedback: 'Warm, appreciative closing!' },
          { text: 'Okay bye.', score: 5, feedback: 'Understandable, though adding "thank you" sounds much more natural.' },
          { text: 'Receipt bad.', score: 1, feedback: 'Unclear phrasing — say "I’ll be sure to keep the receipt, thanks!"' }
        ]
      }
    ]
  },
  {
    id: 'conv-travelling',
    topic: 'Travelling',
    icon: '✈️',
    level: 'Intermediate',
    description: 'Handle airport check-in, gate questions, and luggage smoothly.',
    steps: [
      {
        speaker: 'Check-in Agent',
        line: 'Good morning! May I see your passport and booking reference?',
        options: [
          { text: 'Of course, here you go. Could I request a window seat if one is available?', score: 10, feedback: 'Polite and clear! Using "if one is available" sounds courteous.' },
          { text: 'Take passport. Window seat now.', score: 2, feedback: 'Sounds demanding. Try "Could I request..." instead.' },
          { text: 'Where is the restaurant?', score: 0, feedback: 'That doesn’t answer the agent’s request first.' }
        ]
      },
      {
        speaker: 'Check-in Agent',
        line: 'I got you seat 14A by the window! How many bags are you checking today?',
        options: [
          { text: 'Just this one suitcase, and I’ll carry my backpack on board.', score: 10, feedback: 'Crystal clear distinction between checked and carry-on luggage.' },
          { text: 'Maybe some bags.', score: 3, feedback: 'Be specific about the exact number of bags.' },
          { text: 'All bags go far away.', score: 1, feedback: 'Unclear! Use "checked bag" and "carry-on".' }
        ]
      },
      {
        speaker: 'Check-in Agent',
        line: 'Great! Boarding begins at 10:15 AM from Gate B7. Have a pleasant flight!',
        options: [
          { text: 'Thanks a lot! Is Gate B7 past the security checkpoint?', score: 10, feedback: 'Excellent practical follow-up question!' },
          { text: 'Good flight to you too.', score: 5, feedback: 'Friendly mistake — agents aren’t flying! Just say "Thank you, have a great day!"' },
          { text: 'No thanks.', score: 1, feedback: 'Sounds dismissive when someone wishes you well.' }
        ]
      }
    ]
  },
  {
    id: 'conv-meeting',
    topic: 'Meeting People',
    icon: '🤝',
    level: 'Beginner–Intermediate',
    description: 'Make warm introductions, ask open questions, and keep conversations flowing.',
    steps: [
      {
        speaker: 'New Acquaintance',
        line: 'Hi! I don’t think we’ve met yet. I’m Priya — what brings you to this workshop?',
        options: [
          { text: 'Nice to meet you, Priya! I’m Alex. I came to improve my communication skills.', score: 10, feedback: 'Warm, confident, and directly answers the question!' },
          { text: 'Workshop is building.', score: 2, feedback: 'Sounds awkward; share your name and reason naturally.' },
          { text: 'Nothing.', score: 1, feedback: 'A one-word answer shuts down the conversation.' }
        ]
      },
      {
        speaker: 'Priya',
        line: 'That’s awesome! I work in graphic design. How about you?',
        options: [
          { text: 'I’m studying software engineering! What kind of design projects do you enjoy most?', score: 10, feedback: 'Great technique: answer AND ask an open follow-up question!' },
          { text: 'I am fine.', score: 3, feedback: 'That answers "How are you?" rather than "What do you do?"' },
          { text: 'Okay.', score: 2, feedback: 'Show curiosity by asking something back.' }
        ]
      }
    ]
  },
  {
    id: 'conv-restaurants',
    topic: 'Restaurants',
    icon: '🍽️',
    level: 'Beginner–Intermediate',
    description: 'Order meals, mention dietary preferences, and ask for the check politely.',
    steps: [
      {
        speaker: 'Server',
        line: 'Hello! Are you ready to order, or do you need a few more minutes?',
        options: [
          { text: 'I think we’re ready! Could I have the grilled salmon with a side salad, please?', score: 10, feedback: 'Natural and polite ordering phrase: "Could I have... please?"' },
          { text: 'Bring me fish now.', score: 2, feedback: 'Too commanding — polite phrasing makes dining pleasant.' },
          { text: 'Salmon is swimming.', score: 0, feedback: 'Not relevant to ordering!' }
        ]
      },
      {
        speaker: 'Server',
        line: 'Certainly! Any allergies or dietary preferences the kitchen should know about?',
        options: [
          { text: 'Yes, I’m allergic to peanuts, so please keep them out of the dressing.', score: 10, feedback: 'Clear and safe way to communicate allergies!' },
          { text: 'No peanuts maybe sometimes.', score: 3, feedback: 'Always state allergies clearly and unambiguously.' },
          { text: 'I like food.', score: 1, feedback: 'Doesn’t address dietary needs.' }
        ]
      },
      {
        speaker: 'Server',
        line: 'How was everything this evening? Can I get you anything else?',
        options: [
          { text: 'Everything was delicious, thank you! Could we have the check whenever you have a moment?', score: 10, feedback: 'Classic polite restaurant English!' },
          { text: 'Money paper please.', score: 2, feedback: 'Use "the check" or "the bill" instead.' },
          { text: 'I leave now.', score: 0, feedback: 'Always request and pay the bill before leaving!' }
        ]
      }
    ]
  },
  {
    id: 'conv-telephone',
    topic: 'Telephone Calls',
    icon: '📞',
    level: 'Intermediate',
    description: 'Confirm appointments, clarify details, and leave polite voicemails.',
    steps: [
      {
        speaker: 'Receptionist',
        line: 'Good afternoon, Greenfield Dental Clinic. How may I assist you?',
        options: [
          { text: 'Hi, this is Maya Patel. I’m calling to reschedule my Thursday appointment if possible.', score: 10, feedback: 'Clear introduction + reason for calling right away!' },
          { text: 'Hello dentist change day.', score: 2, feedback: 'Try stating your full name and purpose in a complete sentence.' },
          { text: 'Who is talking?', score: 1, feedback: 'The receptionist already introduced the clinic.' }
        ]
      },
      {
        speaker: 'Receptionist',
        line: 'Of course, Maya. Does Friday at 2:30 PM work for you?',
        options: [
          { text: 'Friday at 2:30 works great! Could you also confirm the clinic address?', score: 10, feedback: 'Confirms clearly and checks an important detail.' },
          { text: 'Maybe Friday maybe Monday.', score: 4, feedback: 'Try giving a clear yes or proposing another exact time.' },
          { text: 'Bye.', score: 1, feedback: 'Too abrupt — confirm the slot before hanging up!' }
        ]
      }
    ]
  },
  {
    id: 'conv-workplace',
    topic: 'Workplace',
    icon: '💻',
    level: 'Intermediate',
    description: 'Give daily updates, ask teammates for help, and agree on deadlines.',
    steps: [
      {
        speaker: 'Team Lead',
        line: 'Morning! How is the customer survey report coming along?',
        options: [
          { text: 'It’s about 80% done! I’ll send over the draft by 3 PM for your review.', score: 10, feedback: 'Specific progress % + clear deadline — teammates love this!' },
          { text: 'Report happening.', score: 2, feedback: 'Too vague; give a realistic status and ETA.' },
          { text: 'I didn’t touch it because boring.', score: 0, feedback: 'Unprofessional tone! If delayed, explain calmly and give a new ETA.' }
        ]
      },
      {
        speaker: 'Team Lead',
        line: 'Awesome! Do you need any support from the design team for the charts?',
        options: [
          { text: 'Actually, yes — a quick review of the chart layout would really help clarity.', score: 10, feedback: 'Constructive collaboration without over-burdening others.' },
          { text: 'Design team do my whole job.', score: 1, feedback: 'Always ask for specific targeted support, not dumping your work.' },
          { text: 'Silence.', score: 0, feedback: 'Give a clear yes or no so the team can plan.' }
        ]
      }
    ]
  },
  {
    id: 'conv-directions',
    topic: 'Asking for Directions',
    icon: '🗺️',
    level: 'Beginner',
    description: 'Politely ask where places are and confirm walking directions.',
    steps: [
      {
        speaker: 'You approach a passerby',
        line: 'How do you start the conversation politely?',
        options: [
          { text: 'Excuse me, could you tell me the way to the nearest subway station?', score: 10, feedback: 'Polite opener ("Excuse me") + clear request!' },
          { text: 'Hey! Subway where?', score: 2, feedback: 'A bit too abrupt when stopping a stranger.' },
          { text: 'Tell me station now.', score: 0, feedback: 'Sounds demanding.' }
        ]
      },
      {
        speaker: 'Passerby',
        line: 'Go straight for two blocks, then turn left at the bakery. You’ll see the sign right there.',
        options: [
          { text: 'Got it — straight two blocks and left at the bakery. Thank you so much!', score: 10, feedback: 'Repeating back key landmarks ensures you never get lost!' },
          { text: 'Bakery?', score: 4, feedback: 'Better to repeat the full directions briefly to confirm.' },
          { text: 'Okay whatever.', score: 1, feedback: 'Sounds ungrateful — always thank someone helping you!' }
        ]
      }
    ]
  },
  {
    id: 'conv-everyday',
    topic: 'Everyday Situations',
    icon: '☕',
    level: 'Beginner–Intermediate',
    description: 'Handle small talk, favors, borrowing items, and friendly apologies.',
    steps: [
      {
        speaker: 'Neighbor',
        line: 'Oh no, I locked myself out while getting the mail! Could I borrow your phone for a quick call?',
        options: [
          { text: 'Of course! Here you go — take all the time you need. Hope everything works out!', score: 10, feedback: 'Kind, reassuring, and genuinely natural!' },
          { text: 'Phone expensive.', score: 2, feedback: 'If hesitant, say politely: "I’m happy to dial the number on speaker for you."' },
          { text: 'No go away.', score: 0, feedback: 'Unfriendly response to a simple neighbor request.' }
        ]
      },
      {
        speaker: 'Neighbor',
        line: 'Thank you so much! I really owe you one. Let me bring you some coffee later!',
        options: [
          { text: 'No worries at all — happy to help! Coffee sounds lovely anytime.', score: 10, feedback: 'Warm, relaxed everyday reply!' },
          { text: 'You owe me 10 dollars.', score: 1, feedback: '"I owe you one" is a friendly idiom, not a literal debt.' },
          { text: 'Do not speak to me.', score: 0, feedback: 'Rude and unnatural.' }
        ]
      }
    ]
  }
]

// ADULT GRAMMAR EXERCISES (MCQ, Sentence Correction, Fill in the Blanks)
export const ADULT_GRAMMAR_EXERCISES = [
  {
    id: 'gram-1',
    topic: 'Tenses & Agreement',
    type: 'mcq',
    prompt: 'By the time we arrived at the station, the train ____ already left.',
    options: ['has', 'had', 'have', 'was'],
    answerIndex: 1,
    explanation: 'Use the past perfect ("had left") for an action completed before another past action ("arrived").'
  },
  {
    id: 'gram-2',
    topic: 'Prepositions',
    type: 'fill_blank',
    prompt: 'She is very good ____ explaining complex ideas simply.',
    answer: 'at',
    acceptableAnswers: ['at'],
    hint: 'Think of the preposition that always pairs with "good" for skills.',
    explanation: 'We always say "good at + verb-ing / noun" (e.g., good at speaking, good at math).'
  },
  {
    id: 'gram-3',
    topic: 'Sentence Correction',
    type: 'correction',
    prompt: 'Fix the error: "He don’t like waiting in long lines."',
    options: [
      'He doesn’t like waiting in long lines.',
      'He don’t likes waiting in long lines.',
      'He not like waiting in long lines.'
    ],
    answerIndex: 0,
    explanation: 'With third-person singular subjects (he/she/it), use "does not / doesn’t" + base verb.'
  },
  {
    id: 'gram-4',
    topic: 'Articles (a / an / the)',
    type: 'mcq',
    prompt: 'It was ____ honest mistake, so nobody was upset.',
    options: ['a', 'an', 'the', 'no article'],
    answerIndex: 1,
    explanation: '"Honest" begins with a silent "h", so it starts with a vowel sound → use "an honest mistake".'
  },
  {
    id: 'gram-5',
    topic: 'Conditionals',
    type: 'fill_blank',
    prompt: 'If I ____ known about the traffic, I would have left earlier.',
    answer: 'had',
    acceptableAnswers: ['had'],
    hint: 'Third conditional pattern: If + past perfect, would have + past participle.',
    explanation: 'Third conditional uses "If + had + past participle" for unreal past situations.'
  },
  {
    id: 'gram-6',
    topic: 'Sentence Correction',
    type: 'correction',
    prompt: 'Choose the most natural sentence:',
    options: [
      'I look forward to meet you tomorrow.',
      'I look forward to meeting you tomorrow.',
      'I am look forward to meeting you tomorrow.'
    ],
    answerIndex: 1,
    explanation: 'After "look forward to", "to" is a preposition, so follow it with a gerund ("meeting").'
  },
  {
    id: 'gram-7',
    topic: 'Pronouns & Modals',
    type: 'mcq',
    prompt: 'You ____ bring an umbrella — the forecast shows clear skies all day.',
    options: ['mustn’t', 'don’t have to', 'couldn’t', 'wouldn’t'],
    answerIndex: 1,
    explanation: '"Don’t have to" means something is unnecessary; "mustn’t" means something is forbidden.'
  },
  {
    id: 'gram-8',
    topic: 'Tenses & Agreement',
    type: 'fill_blank',
    prompt: 'Each of the students ____ received their workbook already.',
    answer: 'has',
    acceptableAnswers: ['has'],
    hint: '"Each" is singular!',
    explanation: '"Each" takes a singular verb ("has"), even when followed by "of the students".'
  }
]

// === PROFESSIONAL MODE CONTENT ===
export const PRO_DAILY_SENTENCES = [
  {
    id: 'ps-1',
    category: 'Executive Alignment',
    casual: 'Let’s talk later and figure out the details.',
    professional: 'Let’s reconvene after reviewing the metrics to finalize the implementation plan.',
    meaning: 'Moves a vague postponement into a structured, outcome-driven follow-up.',
    context: 'Meetings, stakeholder threads, cross-functional syncs.'
  },
  {
    id: 'ps-2',
    category: 'Managing Expectations',
    casual: 'We probably won’t finish this on time.',
    professional: 'Given current dependencies, the delivery date is at risk; I recommend reprioritizing phase two.',
    meaning: 'Flags risk calmly with a clear solution instead of creating alarm.',
    context: 'Status updates, sprint reviews, client emails.'
  },
  {
    id: 'ps-3',
    category: 'Constructive Pushback',
    casual: 'I think that idea is bad and won’t work.',
    professional: 'I have concerns about the scalability of that approach; may I propose a lower-risk alternative?',
    meaning: 'Challenges an idea respectfully while focusing on objective business impact.',
    context: 'Architecture reviews, strategy meetings, negotiations.'
  },
  {
    id: 'ps-4',
    category: 'Follow-Up & Ownership',
    casual: 'Did you do the thing I sent you?',
    professional: 'Following up on the attached proposal — please let me know if you need any clarification before Friday’s sign-off.',
    meaning: 'Polite, professional nudge that respects the recipient’s time.',
    context: 'Client emails, executive follow-ups, vendor pacts.'
  },
  {
    id: 'ps-5',
    category: 'Data-Driven Confidence',
    casual: 'I feel like customers really like the new page.',
    professional: 'Early telemetry indicates a 24% uplift in conversion following the redesign.',
    meaning: 'Replaces subjective guesses with measurable business impact.',
    context: 'Boardroom presentations, quarterly reviews, investor decks.'
  },
  {
    id: 'ps-6',
    category: 'Closing Negotiations',
    casual: 'Take this price or forget it.',
    professional: 'This reflects our most competitive tier; we’d be glad to explore multi-year terms to bridge the remaining gap.',
    meaning: 'Holds firm on value while keeping the partnership door open.',
    context: 'Enterprise sales, procurement, M&A term sheets.'
  }
]

// ALL 6 REQUIRED PROFESSIONAL CONVERSATION TOPICS
export const PRO_CONVERSATIONS = [
  {
    id: 'pconv-interview',
    topic: 'Job Interviews',
    icon: '🎯',
    level: 'Career & Leadership',
    description: 'Articulate impact, own setbacks constructively, and close interviews sharply.',
    steps: [
      {
        speaker: 'Hiring Manager',
        line: 'Walk me through a time you handled conflicting priorities under a tight deadline.',
        options: [
          { text: 'I aligned with stakeholders on business impact, deferred low-ROI scope, and shipped the core release two days early.', score: 10, feedback: 'Executive-grade STAR response: prioritization, alignment, measurable outcome!' },
          { text: 'Everyone kept asking for things so I just stayed up super late doing it all.', score: 4, feedback: 'Shows effort, but misses strategic prioritization and stakeholder communication.' },
          { text: 'I don’t really get stressed because my team does the hard parts.', score: 0, feedback: 'Avoid shifting credit or downplaying ownership.' }
        ]
      },
      {
        speaker: 'Hiring Manager',
        line: 'Do you have any questions for us?',
        options: [
          { text: 'What does exceptional performance look like in the first 90 days for this role?', score: 10, feedback: 'High-impact question that signals strategic ownership and results focus.' },
          { text: 'Nope, all good.', score: 1, feedback: 'Always ask thoughtful questions to show preparation and genuine interest.' },
          { text: 'How many vacations can I skip work for?', score: 0, feedback: 'Poor phrasing for an interview closing question.' }
        ]
      }
    ]
  },
  {
    id: 'pconv-meetings',
    topic: 'Business Meetings',
    icon: '📊',
    level: 'Executive',
    description: 'Drive agendas, synthesize debate, and lock down clear action items.',
    steps: [
      {
        speaker: 'Product VP',
        line: 'We’ve debated this pricing model for 30 minutes without consensus. How should we proceed?',
        options: [
          { text: 'Let’s test both tiers with a 5% cohort for two weeks and reconvene with empirical conversion data.', score: 10, feedback: 'Decisive, data-driven, and breaks deadlock constructively!' },
          { text: 'Let’s just keep arguing until someone gives up.', score: 0, feedback: 'Unproductive! Strong leaders propose clear decision mechanisms.' },
          { text: 'Maybe we can schedule another hour-long meeting next month.', score: 3, feedback: 'Pushing decisions off slows execution without adding new information.' }
        ]
      },
      {
        speaker: 'Product VP',
        line: 'Agreed. Who owns the next steps?',
        options: [
          { text: 'I’ll circulate the test spec by EOD today; Maya owns analytics tracking, and we’ll review results next Tuesday.', score: 10, feedback: 'Clear owners, exact deliverables, and firm review date!' },
          { text: 'Someone from the team can look at it soon.', score: 2, feedback: 'Always assign a single named owner and due date.' },
          { text: 'Hopefully it gets done.', score: 0, feedback: 'Passive phrasing weakens accountability.' }
        ]
      }
    ]
  },
  {
    id: 'pconv-client',
    topic: 'Client Communication',
    icon: '🤝',
    level: 'Client-Facing',
    description: 'Handle service delays, manage expectations, and preserve executive trust.',
    steps: [
      {
        speaker: 'Enterprise Client',
        line: 'Your migration delay just cost our team two days of planning. What’s going on?',
        options: [
          { text: 'I take full accountability for the delay. Here is the root cause, the mitigation already underway, and our revised 48-hour recovery plan.', score: 10, feedback: 'Gold-standard crisis communication: ownership + transparency + concrete plan!' },
          { text: 'It’s not our fault, another vendor broke their API.', score: 2, feedback: 'Blame-shifting erodes trust; clients expect ownership.' },
          { text: 'Two days isn’t that big of a deal.', score: 0, feedback: 'Never minimize a client’s operational pain.' }
        ]
      },
      {
        speaker: 'Enterprise Client',
        line: 'Appreciate the honesty. How do we prevent this next quarter?',
        options: [
          { text: 'We’re adding automated dry-run checks and a shared milestone dashboard visible to both teams.', score: 10, feedback: 'Systemic fix + visibility builds lasting executive confidence!' },
          { text: 'We’ll try really hard next time.', score: 3, feedback: 'Promising effort isn’t enough — describe specific safeguards.' },
          { text: 'No idea yet.', score: 1, feedback: 'Always propose a concrete preventative measure.' }
        ]
      }
    ]
  },
  {
    id: 'pconv-negotiation',
    topic: 'Negotiations',
    icon: '⚖️',
    level: 'Senior / Commercial',
    description: 'Defend pricing value, explore win-win trade-offs, and close cleanly.',
    steps: [
      {
        speaker: 'Procurement Director',
        line: 'Your competitor is offering a 20% lower license fee. Can you match it?',
        options: [
          { text: 'Our total cost of ownership includes onboarding, SLA guarantees, and compliance audit support — though I can structure a 12% step-up discount on a two-year commitment.', score: 10, feedback: 'Superb value defense paired with a structured commercial concession!' },
          { text: 'Okay fine, we’ll cut our price by 30% right now.', score: 1, feedback: 'Never give steep unilateral discounts without reciprocal value.' },
          { text: 'That competitor is terrible.', score: 2, feedback: 'Never disparage competitors; differentiate objectively on value.' }
        ]
      },
      {
        speaker: 'Procurement Director',
        line: 'A two-year agreement could work if legal signs off on the uptime SLA.',
        options: [
          { text: 'Perfect — I’ll send our redlined MSA and SLA schedule this afternoon so legal can review in parallel.', score: 10, feedback: 'Maintains momentum and simplifies the closing path.' },
          { text: 'Call me back someday when legal finishes.', score: 2, feedback: 'Passive phrasing risks losing deal momentum.' },
          { text: 'Our legal doesn’t talk to customers.', score: 0, feedback: 'Creates unnecessary friction during closing.' }
        ]
      }
    ]
  },
  {
    id: 'pconv-presentations',
    topic: 'Presentations',
    icon: '🎤',
    level: 'Boardroom',
    description: 'Open strongly, defend metrics under pressure, and summarize key takeaways.',
    steps: [
      {
        speaker: 'Board Member',
        line: 'Skip the background slide — what is the single biggest risk to our Q4 target?',
        options: [
          { text: 'Customer churn in the mid-market segment is the primary risk; shifting 15% of CS capacity to proactive renewals protects $2.4M in ARR.', score: 10, feedback: 'Direct, composed, quantified, and immediately proposes a remedy!' },
          { text: 'Wait, I have 14 slides before we get to risks.', score: 1, feedback: 'Never cling rigidly to slides when an executive asks directly.' },
          { text: 'Everything looks totally perfect, zero risks!', score: 0, feedback: 'Dismissing risk destroys credibility in board settings.' }
        ]
      },
      {
        speaker: 'Board Member',
        line: 'Good answer. What decision do you need from the board today?',
        options: [
          { text: 'Approval to reallocate $180K from paid ads into customer retention tooling starting Monday.', score: 10, feedback: 'Crisp, specific "ask" with clear amount and timeline!' },
          { text: 'Just wanted to share an update.', score: 3, feedback: 'Always clarify whether a deck is for approval, alignment, or feedback.' },
          { text: 'Whatever you all think is best.', score: 1, feedback: 'Executives expect a concrete recommendation.' }
        ]
      }
    ]
  },
  {
    id: 'pconv-workplace',
    topic: 'Workplace Discussions',
    icon: '🏢',
    level: 'Cross-Functional',
    description: 'Resolve cross-team friction diplomatically and keep execution aligned.',
    steps: [
      {
        speaker: 'Engineering Peer',
        line: 'Your team changed the requirements mid-sprint again. This slows everyone down.',
        options: [
          { text: 'That’s completely fair feedback. Let’s lock scope after sprint planning and route urgent changes through a quick impact check together.', score: 10, feedback: 'Validates peer concern and institutes a fair collaborative process!' },
          { text: 'Well, sales made me do it, so complain to them.', score: 1, feedback: 'Deflecting damages trust between peer teams.' },
          { text: 'You’re just being overly sensitive.', score: 0, feedback: 'Dismissive and undermines psychological safety.' }
        ]
      }
    ]
  }
]

// PROFESSIONAL WRITING LAB EXERCISES
export const PRO_WRITING_EXERCISES = {
  emailExercises: [
    {
      id: 'we-1',
      title: 'Delayed Deliverable Notice to Client',
      scenario: 'Your team needs 2 extra days to finish a quarterly analytics dashboard for an executive client. Write a concise, professional email taking ownership, explaining the value of accuracy, and giving a clear new delivery date.',
      requiredKeywords: ['apolog', 'update', 'delivery', 'thank'],
      bonusKeywords: ['accountability', 'accuracy', 'schedule', 'friday', 'tomorrow', 'priority', 'review', 'next steps'],
      sampleStrong: 'Subject: Updated Delivery Schedule — Q3 Analytics Dashboard\n\nHi Elena,\n\nI want to share a quick update regarding the Q3 analytics dashboard. To ensure complete data accuracy before your executive briefing, our team is running an additional validation check. As a result, we will deliver the finalized dashboard by Thursday at 2:00 PM.\n\nI appreciate your patience and take full accountability for the shift. Please let me know if you would like a preliminary summary ahead of the final handoff.\n\nBest regards,\nAlex'
    },
    {
      id: 'we-2',
      title: 'Requesting Executive Budget Approval',
      scenario: 'Write a persuasive email to your VP requesting $12,000 for an automated testing tool that reduces production bugs by 40% and saves 10 engineering hours per week.',
      requiredKeywords: ['request', 'budget', 'reduce', 'roi'],
      bonusKeywords: ['recommend', 'impact', 'hours', 'approval', 'quarter', 'scalable', 'efficiency', 'next steps'],
      sampleStrong: 'Subject: Approval Request: Automated QA Tooling ($12K Annual Investment)\n\nHi Marcus,\n\nI am writing to request budget approval of $12,000 for an automated testing platform. Based on our pilot, this investment is projected to reduce production regressions by 40% and save roughly 10 engineering hours per week — delivering positive ROI within the first quarter.\n\nI recommend moving forward before sprint 14 begins. Could we confirm approval by Wednesday so procurement can finalize onboarding?\n\nBest regards,\nAlex'
    }
  ],
  comparisons: [
    {
      id: 'cmp-1',
      title: 'Following Up on an Unanswered Email',
      informal: 'Hey, did u see my email from last week?? I really need an answer ASAP because my boss is bugging me.',
      formal: 'Subject: Follow-Up: Q3 Vendor Proposal\n\nHi Daniel,\n\nI hope your week is going well. I am gently following up on the proposal I sent last Tuesday. Whenever convenient, could you share your initial feedback so we can keep our Q3 timeline on track?\n\nWarm regards,\nPriya',
      keyTakeaways: [
        'Removes accusatory tone ("did u see", "bugging me").',
        'States a clear business reason (keeping the Q3 timeline on track).',
        'Uses polite, respectful call to action.'
      ]
    },
    {
      id: 'cmp-2',
      title: 'Declining a Meeting Invite Politely',
      informal: 'Sorry can’t make it to your meeting, too busy with real work. Send notes maybe.',
      formal: 'Subject: Conflict for Thursday’s Roadmap Sync\n\nHi Team,\n\nThank you for the invite. I have a competing client commitment during that window and will be unable to attend live. I will review the pre-read beforehand and share my notes asynchronously by Wednesday evening.\n\nBest,\nSarah',
      keyTakeaways: [
        'Values the meeting instead of dismissing it ("real work").',
        'Shows proactive ownership by contributing asynchronously.',
        'Keeps wording concise and respectful.'
      ]
    }
  ],
  sentenceImprovements: [
    {
      id: 'si-1',
      casual: 'We got a lot of complaints because the app was really slow.',
      options: [
        'We experienced elevated customer escalations stemming from latency issues.',
        'The app was super laggy and folks got mad.',
        'There were big complaints about slowness stuff.'
      ],
      answerIndex: 0,
      explanation: '"Elevated customer escalations" and "latency issues" convey precise business and technical clarity.'
    },
    {
      id: 'si-2',
      casual: 'I’m sorry I messed up the numbers in the report.',
      options: [
        'Oops, my bad on those weird numbers.',
        'Thank you for flagging the discrepancy; I have updated the report and verified the revised figures.',
        'Nobody told me the numbers had to be exact.'
      ],
      answerIndex: 1,
      explanation: 'Ownership + immediate correction + verification demonstrates executive maturity.'
    },
    {
      id: 'si-3',
      casual: 'We should copy what our biggest competitor does.',
      options: [
        'Let’s just steal their features fast.',
        'We should benchmark our roadmap against market leaders while differentiating on core value.',
        'Let’s do whatever they do.'
      ],
      answerIndex: 1,
      explanation: '"Benchmark" and "differentiating" frame competitive analysis strategically.'
    }
  ],
  vocabReplacements: [
    { id: 'vr-1', weak: 'very important', options: ['pivotal', 'big', 'nice'], answerIndex: 0, example: 'Securing SOC2 compliance is pivotal for enterprise sales.' },
    { id: 'vr-2', weak: 'fix the problem', options: ['mitigate the risk', 'undo things', 'sort stuff'], answerIndex: 0, example: 'We deployed failover nodes to mitigate the outage risk.' },
    { id: 'vr-3', weak: 'work together', options: ['collaborate seamlessly', 'stick near', 'hang out'], answerIndex: 0, example: 'Product and legal collaborated seamlessly ahead of launch.' },
    { id: 'vr-4', weak: 'make sure', options: ['ascertain', 'hope', 'guess'], answerIndex: 0, example: 'Please ascertain whether all regional leads approved the memo.' },
    { id: 'vr-5', weak: 'clear and easy to understand', options: ['lucid', 'loud', 'heavy'], answerIndex: 0, example: 'Her lucid summary turned a 40-page audit into three takeaways.' }
  ]
}

// Evaluate Professional Email Writing Submission
export function evaluateWritingSubmission(exercise, text) {
  const clean = (text || '').trim()
  const lower = clean.toLowerCase()
  const words = clean.split(/\s+/).filter(Boolean)
  const wordCount = words.length

  const feedback = []
  let score = 0

  // Greeting check (15 pts)
  const hasGreeting = /(hi |hello |dear |good morning|good afternoon)/i.test(clean)
  if (hasGreeting) {
    score += 15
    feedback.push({ type: 'strength', text: 'Strong professional greeting included.' })
  } else {
    feedback.push({ type: 'improve', text: 'Add a polite greeting (e.g., "Hi [Name]," or "Dear [Name],").' })
  }

  // Sign-off check (15 pts)
  const hasSignOff = /(regards|sincerely|best|thank you|warmly|respectfully)/i.test(clean)
  if (hasSignOff) {
    score += 15
    feedback.push({ type: 'strength', text: 'Courteous closing sign-off included.' })
  } else {
    feedback.push({ type: 'improve', text: 'End with a formal sign-off like "Best regards," followed by your name.' })
  }

  // Length / clarity check (20 pts)
  if (wordCount >= 35 && wordCount <= 180) {
    score += 20
    feedback.push({ type: 'strength', text: `Ideal executive brevity (${wordCount} words).` })
  } else if (wordCount >= 20) {
    score += 12
    feedback.push({ type: 'improve', text: `Aim for 35–150 concise words (currently ${wordCount}).` })
  } else {
    score += 4
    feedback.push({ type: 'improve', text: 'Your response is too short. Include context, impact, and next steps.' })
  }

  // Required keywords (30 pts)
  const req = exercise?.requiredKeywords || []
  const matchedReq = req.filter((k) => lower.includes(k.toLowerCase()))
  const reqScore = req.length ? Math.round((matchedReq.length / req.length) * 30) : 20
  score += reqScore
  if (matchedReq.length === req.length) {
    feedback.push({ type: 'strength', text: 'Covered every core business intent in your message!' })
  } else {
    const missing = req.filter((k) => !lower.includes(k.toLowerCase()))
    feedback.push({ type: 'improve', text: `Consider explicitly addressing terms like: ${missing.join(', ')}.` })
  }

  // Bonus executive vocabulary (15 pts)
  const bonus = exercise?.bonusKeywords || []
  const matchedBonus = bonus.filter((k) => lower.includes(k.toLowerCase()))
  const bonusScore = Math.min(15, matchedBonus.length * 5)
  score += bonusScore
  if (matchedBonus.length > 0) {
    feedback.push({ type: 'strength', text: `Elevated executive phrasing detected: ${matchedBonus.join(', ')}.` })
  }

  // Avoid slang/casual filler penalty (5 pts)
  const casualFlags = ['u ', 'ur ', 'asap', 'gonna', 'wanna', 'idk', 'btw', '!!', '??', 'my bad', 'lol']
  const foundCasual = casualFlags.filter((f) => lower.includes(f))
  if (foundCasual.length === 0) {
    score += 5
    feedback.push({ type: 'strength', text: 'Crisp corporate tone with zero informal slang.' })
  } else {
    feedback.push({ type: 'improve', text: `Replace informal phrasing (${foundCasual.join(', ')}) with polished workplace language.` })
  }

  score = Math.max(0, Math.min(100, score))
  const grade = score >= 85 ? 'Executive Ready' : score >= 65 ? 'Strong Draft' : 'Needs Refinement'

  return { score, grade, wordCount, feedback, sampleStrong: exercise?.sampleStrong || '' }
}
