import { useState } from 'react'
import './App.css'
import Flashcard from './components/Flashcard.jsx'

function App() {
  const cards = [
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
      answer: "useState",
      category: "React",
      difficulty: "Medium"
    },
    {
      question: "What is the right temperature to fire porcelain",
      answer: "2340 - 2381 F",
      category: "Temperature",
      difficulty: "Hard"
    }
  ]

  const [currentCard, setCurrentCard] = useState(0)
  
  const getRandomCard = () => {
    let randomIndex = Math.floor(Math.random() * cards.length)

    while (randomIndex === currentCard) {
      randomIndex = Math.floor(Math.random() * cards.length)
    }

    setCurrentCard(randomIndex)
  }

  return (
    <div className="App">
      <h1>Ceramics Sculpture Flashcards</h1>

      <p>
        Grow your skills in ceramics sculpting!
      </p>

      <p>Number of cards: {cards.length}</p>

      <Flashcard
        key={currentCard}
        question={cards[currentCard].question}
        answer={cards[currentCard].answer}
        category={cards[currentCard].category}
        difficulty={cards[currentCard].difficulty}
      />
      <button onClick={getRandomCard}>Next</button>
    </div>
  )
}

export default App