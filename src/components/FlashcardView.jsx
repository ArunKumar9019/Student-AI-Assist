import React, { useState } from 'react';

export default function FlashcardView({ flashcards, onFinishCards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!flashcards || flashcards.length === 0) {
    return <div>No flashcards available.</div>;
  }

  const currentCard = flashcards[currentIndex];
  const totalCards = flashcards.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalCards) * 100);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < totalCards - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="flashcard-container">
      {/* Top Counter Bar */}
      <div className="flashcard-meta">
        <span className="card-counter-tag">
          FLASHCARD {currentIndex + 1} / {totalCards}
        </span>
        <span className="progress-percentage-tag">{progressPercent}% Completed</span>
      </div>

      {/* Progress Line */}
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      {/* Interactive Flip Card Container */}
      <div 
        className={`flashcard-3d ${isFlipped ? 'flipped' : ''}`} 
        onClick={handleFlip}
        role="button"
        tabIndex={0}
        aria-label="Click to flip card"
      >
        <div className="flashcard-inner">
          {/* Front View */}
          <div className="flashcard-face flashcard-front">
            <div className="card-side-label">QUESTION</div>
            <div className="card-content-text">{currentCard.question}</div>
            <div className="card-flip-hint">💡 Tap card or click Flip to reveal answer</div>
          </div>

          {/* Back View */}
          <div className="flashcard-face flashcard-back">
            <div className="card-side-label answer-label">ANSWER</div>
            <div className="card-content-text answer-text">{currentCard.answer}</div>
            <div className="card-flip-hint">🔄 Tap card to view question again</div>
          </div>
        </div>
      </div>

      {/* Controls Footer */}
      <div className="flashcard-controls">
        <button
          className="btn btn-secondary"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>

        <button className="btn btn-primary btn-flip" onClick={handleFlip}>
          {isFlipped ? '🔄 Show Question' : '💡 Flip Answer'}
        </button>

        {currentIndex === totalCards - 1 ? (
          <button className="btn btn-success" onClick={onFinishCards}>
            Take Quiz Ready →
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleNext}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
