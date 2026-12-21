export const MASCOTS = [
  {
    id: 'sparky',
    name: 'Sparky the Dragon',
    title: 'The Brave Firefly',
    color: '#FF6B6B',
    bgColor: '#FFE3E3',
    borderColor: '#FFA8A8',
    avatar: '🐲',
    badge: '🔥',
    greeting: "Roar! I'm Sparky! Let's conquer super fun challenges today!",
    personality: 'Energetic, brave, and loves high-fives!'
  },
  {
    id: 'pip',
    name: 'Pip the Penguin',
    title: 'The Chill Explorer',
    color: '#339AF0',
    bgColor: '#D0EBFF',
    borderColor: '#74C0FC',
    avatar: '🐧',
    badge: '❄️',
    greeting: "Waddle waddle! I'm Pip! Let's slide into learning adventures!",
    personality: 'Curious, cheerful, and loves puzzles!'
  },
  {
    id: 'luna',
    name: 'Luna the Bunny',
    title: 'The Creative Dreamer',
    color: '#CC5DE8',
    bgColor: '#F3D9FA',
    borderColor: '#DA77F2',
    avatar: '🐰',
    badge: '🌸',
    greeting: "Hop hop! I'm Luna! Together we will paint, read, and smile!",
    personality: 'Sweet, artistic, and loves colorful stories!'
  },
  {
    id: 'cosmo',
    name: 'Cosmo the Bot',
    title: 'The Space Explorer',
    color: '#20C997',
    bgColor: '#C3FAE8',
    borderColor: '#63E6BE',
    avatar: '🤖',
    badge: '⚡',
    greeting: "Beep-boop! I'm Cosmo! Initializing awesome brain power!",
    personality: 'Smart, inventive, and loves science gadgets!'
  },
  {
    id: 'leo',
    name: 'Leo the Lion Cub',
    title: 'The King of Math',
    color: '#FCC419',
    bgColor: '#FFF3BF',
    borderColor: '#FFE066',
    avatar: '🦁',
    badge: '👑',
    greeting: "Hi there! I'm Leo! You are going to be a learning superstar today!",
    personality: 'Loyal, fun-loving, and loves counting stars!'
  }
]

export const LEARNING_GOALS = [
  {
    id: 'math',
    label: 'Math & Numbers Magic',
    emoji: '🔢',
    color: '#FF6B6B',
    desc: 'Count, add, subtract, and solve math puzzles'
  },
  {
    id: 'reading',
    label: 'Phonics & Story Time',
    emoji: '📚',
    color: '#4DABF7',
    desc: 'Learn ABCs, read words, and explore stories'
  },
  {
    id: 'science',
    label: 'Space & Nature Secrets',
    emoji: '🚀',
    color: '#20C997',
    desc: 'Planets, animals, dino facts, and world wonder'
  },
  {
    id: 'art',
    label: 'Art, Drawing & Colors',
    emoji: '🎨',
    color: '#CC5DE8',
    desc: 'Paint, sketch, learn colors, and make art'
  },
  {
    id: 'puzzles',
    label: 'Brain Games & Logic',
    emoji: '🧩',
    color: '#FCC419',
    desc: 'Memory games, shape sorters, and coding paths'
  },
  {
    id: 'animals',
    label: 'Animals & Fun Sounds',
    emoji: '🐾',
    color: '#FF922B',
    desc: 'Discover cute animal calls, habitats, and trivia'
  }
]

export const AGE_STAGES = [
  {
    key: 'toddler',
    minAge: 3,
    maxAge: 5,
    title: 'Little Cubs (Ages 3-5)',
    subtitle: 'Preschool & Kindergarten Magic',
    icon: '🐣',
    tagColor: '#FF6B6B',
    accentColor: '#FFF0F6',
    features: ['Big Chunky Buttons', 'Animal Sounds & Colors', 'Bubble Pop 1-2-3', 'ABC Picture Phonics']
  },
  {
    key: 'explorer',
    minAge: 6,
    maxAge: 8,
    title: 'Curious Explorers (Ages 6-8)',
    subtitle: 'Early Elementary Adventures',
    icon: '🦊',
    tagColor: '#339AF0',
    accentColor: '#E7F5FF',
    features: ['Hungry Monster Math', 'Story Quest Word Builder', 'Cartoon Memory Match', 'Solar System Jump']
  },
  {
    key: 'superstar',
    minAge: 9,
    maxAge: 12,
    title: 'Master Navigators (Ages 9-12)',
    subtitle: 'Upper Grade Quests & Logic',
    icon: '🚀',
    tagColor: '#20C997',
    accentColor: '#E6FCF5',
    features: ['Speed Math Blitz', 'Junior Science Odyssey', 'Code-The-Bot Maze', 'Magic Doodle Canvas']
  }
]

export function getStageForAge(age) {
  const num = parseInt(age, 10) || 5
  if (num <= 5) return AGE_STAGES[0]
  if (num <= 8) return AGE_STAGES[1]
  return AGE_STAGES[2]
}
