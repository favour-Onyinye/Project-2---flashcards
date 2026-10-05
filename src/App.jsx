import { useState } from 'react'
import './App.css'
import Flashcard from './components/Flashcard.jsx'

function App() {
  const initialCards = [
    {
      question: "What is Ceramics?",
      answer: "Ceramics are materials made by shaping clay or other nonmetallic minerals and then heating them at very high temperatures until they become hard and permanent",
      category: "Definition",
      difficulty: "Easy"
    },
    {
      question: "What are the common types of ceramics?",
      answer: "Earthenware, Stoneware, and porcelain",
      category: "Types",
      difficulty: "Easy"
    },
    {
      question: "What happens if you overfire porcelain in the kiln?",
      answer: "Overfiring porcelain means heating it beyond its recommended maturity range, either by using too high a temperature or holding it at high heat too long.",
      category: "Firing",
      difficulty: "Medium"
    },
    {
      question: "Why do trapped gases cause bloating in clay bodies?",
      answer: "Trapped gases expand during firing and can create swollen areas or bubbles in the clay body.",
      category: "Firing",
      difficulty: "Medium"
    },
    {
      question: "What is the right temperature to fire porcelain",
      answer: "2340 - 2381 F",
      category: "Temperature",
      difficulty: "Hard"
    }
  ]

  const [cards, setCards] = useState(initialCards)
  const [currentCard, setCurrentCard] = useState(0)
  const [userGuess, setUserGuess] = useState('')
  const [feedback, setFeedback] = useState('')
  const [currentStreak, setCurrentStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)
  const [masteredCards, setMasteredCards] = useState([])

  const shuffleCards = () => {
    const shuffledCards = [...cards].sort(() => Math.random() - 0.5)

    setCards(shuffledCards)
    setCurrentCard(0)
    setUserGuess('')
    setFeedback('')
  }

  const checkAnswer = () => {
    if (userGuess.trim() === '') {
      setFeedback('Please enter an answer.')
      return
    }

    const normalizeText = (text) => {
      return text
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    }

    const normalizedGuess = normalizeText(userGuess)
    const normalizedAnswer = normalizeText(cards[currentCard].answer)

    if (normalizedGuess === normalizedAnswer) {
      const newStreak = currentStreak + 1

      setFeedback('Correct!')
      setCurrentStreak(newStreak)

      if (newStreak > longestStreak) {
        setLongestStreak(newStreak)
      }
    } else {
      setFeedback('Incorrect!')
      setCurrentStreak(0)
    }
  }

  const goToNextCard = () => {
    setCurrentCard(currentCard + 1)
    setUserGuess('')
    setFeedback('')
  }

  const goToPreviousCard = () => {
    setCurrentCard(currentCard - 1)
    setUserGuess('')
    setFeedback('')
  }

  const markAsMastered = () => {
    const masteredCard = cards[currentCard]

    setMasteredCards([...masteredCards, masteredCard])

    const remainingCards = cards.filter(
      (_, index) => index !== currentCard
    )

    setCards(remainingCards)
    setUserGuess('')
    setFeedback('')

    if (currentCard >= remainingCards.length) {
      setCurrentCard(Math.max(remainingCards.length - 1, 0))
    }
  }

  return (
    <div className="App">
      <h1>Ceramics Sculpture Flashcards</h1>

      <p>Grow your skills in ceramics sculpting!</p>

      <p>Number of cards: {cards.length}</p>
      <p>Mastered Cards: {masteredCards.length}</p>

      <p>Current Streak: {currentStreak}</p>
      <p>Longest Streak: {longestStreak}</p>

      {cards.length > 0 ? (
        <>
          <p>
            Card {currentCard + 1} of {cards.length}
          </p>

          <Flashcard
            key={currentCard}
            question={cards[currentCard].question}
            answer={cards[currentCard].answer}
            category={cards[currentCard].category}
            difficulty={cards[currentCard].difficulty}
          />

          <input
            type="text"
            placeholder="Enter your answer"
            value={userGuess}
            onChange={(e) => setUserGuess(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                checkAnswer()
              }
            }}
          />

          <button onClick={checkAnswer}>
            Submit Guess
          </button>

          <p
            className={
              feedback === 'Correct!'
                ? 'correct-feedback'
                : feedback === 'Incorrect!'
                ? 'incorrect-feedback'
                : feedback === 'Please enter an answer.'
                ? 'warning-feedback'
                : ''
            }
          >
            {feedback}
          </p>

          <button
            onClick={goToPreviousCard}
            disabled={currentCard === 0}
          >
            Previous
          </button>

          <button onClick={shuffleCards}>
            Shuffle
          </button>

          <button
            onClick={goToNextCard}
            disabled={currentCard === cards.length - 1}
          >
            Next
          </button>

          <button onClick={markAsMastered}>
            Mark as Mastered
          </button>
        </>
      ) : (
        <div className="completed-message">
          <h2>🎉 You mastered all the cards!</h2>
          <p>Great job completing the ceramics flashcard set.</p>
        </div>
      )}
    </div>
  )
}

export default App