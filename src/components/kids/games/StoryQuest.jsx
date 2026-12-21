import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Volume2, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react'

const STORIES = [
  {
    title: 'The Moon Explorer 🚀',
    illustration: '🌕 🧑‍🚀 ✨',
    sentenceBefore: 'The brave astronaut zoomed into space and landed on the',
    missingWord: 'Moon',
    sentenceAfter: 'to collect shiny space rocks!',
    options: ['Moon', 'Kitchen', 'Backyard', 'Bicycle'],
    fullSpeech: 'The brave astronaut zoomed into space and landed on the Moon to collect shiny space rocks!'
  },
  {
    title: 'The Dragon Campfire 🔥',
    illustration: '🐲 ⛺ 🍢',
    sentenceBefore: 'Sparky the dragon lit the campfire to roast sweet gooey',
    missingWord: 'Marshmallows',
    sentenceAfter: 'under the twinkling stars.',
    options: ['Marshmallows', 'Stones', 'Notebooks', 'Shoes'],
    fullSpeech: 'Sparky the dragon lit the campfire to roast sweet gooey Marshmallows under the twinkling stars.'
  },
  {
    title: 'The Snowy Slide ❄️',
    illustration: '🐧 🏔️ 🛷',
    sentenceBefore: 'Pip the little penguin wore a colorful warm beanie and rode his',
    missingWord: 'Sled',
    sentenceAfter: 'down the icy hill with a happy giggle!',
    options: ['Sled', 'Airplane', 'Toaster', 'Lawnmower'],
    fullSpeech: 'Pip the little penguin wore a colorful warm beanie and rode his Sled down the icy hill with a happy giggle!'
  }
]

export default function StoryQuest({ onEarnStar }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedWord, setSelectedWord] = useState(null)
  const [isCorrect, setIsCorrect] = useState(false)
  const [feedback, setFeedback] = useState('')

  const story = STORIES[currentIdx]

  const handlePickWord = (word) => {
    sounds.playClick()
    setSelectedWord(word)

    if (word === story.missingWord) {
      sounds.playStarChime()
      setIsCorrect(true)
      setFeedback('🌟 Perfect! That makes a wonderful story!')
      sounds.speakText(story.fullSpeech)
      if (onEarnStar) onEarnStar(3)

      try {
        confetti({ particleCount: 45, spread: 65, origin: { y: 0.6 } })
      } catch (e) {}
    } else {
      sounds.playBoing()
      setIsCorrect(false)
      setFeedback(`Hmm, does a "${word}" make sense here? Try again! 🧐`)
      sounds.speakText(`Hmm, does a ${word} make sense here? Try again!`)
    }
  }

  const handleNextStory = () => {
    sounds.playClick()
    setSelectedWord(null)
    setIsCorrect(false)
    setFeedback('')
    setCurrentIdx((prev) => (prev + 1) % STORIES.length)
  }

  return (
    <div className="story-quest-container">
      {/* Story book page */}
      <div className="story-book-frame">
        <div className="story-header-bar">
          <span className="story-theme-badge">📖 Story Time Explorer</span>
          <h3 className="story-title">{story.title}</h3>
          <button
            type="button"
            onClick={() => sounds.speakText(story.fullSpeech)}
            className="btn-story-audio"
          >
            <Volume2 size={18} /> Read Story
          </button>
        </div>

        <div className="story-art-stage">
          <span className="story-art-emojis">{story.illustration}</span>
        </div>

        <div className="story-text-card">
          <p className="story-sentence">
            "{story.sentenceBefore}{' '}
            <span
              className={`blank-slot ${selectedWord ? (isCorrect ? 'blank-correct' : 'blank-wrong') : ''}`}
            >
              {selectedWord ? selectedWord : '______'}
            </span>{' '}
            {story.sentenceAfter}"
          </p>
        </div>

        {feedback && (
          <div className={`story-feedback-banner ${isCorrect ? 'fb-correct' : 'fb-wrong'}`}>
            {feedback}
          </div>
        )}

        <div className="word-tiles-grid">
          {story.options.map((word) => {
            const isChosen = selectedWord === word
            return (
              <button
                key={word}
                type="button"
                onClick={() => handlePickWord(word)}
                className={`btn-bubble ${isChosen && isCorrect ? 'btn-bubble-green' : isChosen ? 'btn-bubble-coral' : 'btn-bubble-blue'} word-tile-btn`}
              >
                {word}
              </button>
            )
          })}
        </div>

        {isCorrect && (
          <div className="next-story-row">
            <button type="button" onClick={handleNextStory} className="btn-bubble btn-bubble-yellow btn-next-story">
              <span>Next Story Adventure!</span> ➡️
            </button>
          </div>
        )}
      </div>

      <style>{`
        .story-quest-container {
          padding: 6px;
        }

        .story-book-frame {
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: 0 6px 0 #232946;
        }

        .story-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 16px;
        }

        .story-theme-badge {
          font-family: var(--font-bubble);
          font-weight: 700;
          color: #CC5DE8;
          font-size: 0.9rem;
          text-transform: uppercase;
        }

        .story-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #232946;
        }

        .btn-story-audio {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #F1F3F5;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
        }

        .story-art-stage {
          background: #F4ECFD;
          border: 2px dashed #DA77F2;
          border-radius: var(--radius-md);
          padding: 18px;
          text-align: center;
          margin-bottom: 20px;
        }

        .story-art-emojis {
          font-size: 3.5rem;
          letter-spacing: 16px;
          display: inline-block;
          animation: mascotBob 3s ease-in-out infinite;
        }

        .story-text-card {
          background: #FFF9DB;
          border: 3px solid #FCC419;
          border-radius: var(--radius-md);
          padding: 20px;
          margin-bottom: 20px;
          text-align: center;
        }

        .story-sentence {
          font-family: var(--font-bubble);
          font-size: 1.35rem;
          font-weight: 600;
          line-height: 1.6;
          color: #232946;
        }

        .blank-slot {
          display: inline-block;
          padding: 2px 14px;
          border-bottom: 4px solid #232946;
          font-weight: 800;
          color: #3A86FF;
          transition: all 0.2s;
        }

        .blank-correct {
          color: #2B8A3E;
          border-bottom-color: #2B8A3E;
          background: #D3F9D8;
          border-radius: 6px;
        }

        .blank-wrong {
          color: #C92A2A;
          border-bottom-color: #C92A2A;
          background: #FFE3E3;
          border-radius: 6px;
        }

        .story-feedback-banner {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 1.1rem;
          padding: 10px 16px;
          border-radius: var(--radius-sm);
          text-align: center;
          margin-bottom: 18px;
        }
        .fb-correct {
          background: #D3F9D8;
          color: #2B8A3E;
          border: 2px solid #2B8A3E;
        }
        .fb-wrong {
          background: #FFE3E3;
          color: #C92A2A;
          border: 2px solid #FF6B6B;
        }

        .word-tiles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }

        .word-tile-btn {
          font-size: 1.15rem;
          padding: 14px 16px;
        }

        .next-story-row {
          text-align: center;
          margin-top: 10px;
        }

        .btn-next-story {
          padding: 14px 28px;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  )
}
