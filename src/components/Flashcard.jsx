import { useState } from 'react'

function Flashcard({ question, answer, category, difficulty }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
  <div
    className={`flashcard ${difficulty.toLowerCase()}`}
    onClick={() => setIsFlipped(!isFlipped)}
    >
    <div className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}>

      <div className="flashcard-front">
        <p className="category">{category}</p>
        <p className="difficulty">{difficulty}</p>

        <h2>{question}</h2>
      </div>

      <div className="flashcard-back">
        <p className="category">{category}</p>
        <p className="difficulty">{difficulty}</p>

        <h2>{answer}</h2>
      </div>

    </div>
  </div>
)
}

export default Flashcard