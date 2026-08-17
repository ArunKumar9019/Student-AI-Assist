import React, { useState, useRef } from 'react';

export default function QuizView({ quizQuestions, onCompleteQuiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const userAnswersRef = useRef([]);

  if (!quizQuestions || quizQuestions.length === 0) {
    return <div>No quiz questions available.</div>;
  }

  const currentQ = quizQuestions[currentIndex];
  const totalQ = quizQuestions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQ) * 100);

  const handleSelectOption = (option) => {
    if (isSubmitted) return; // Lock options after submission
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption || isSubmitted) return;

    const isCorrect = selectedOption.toLowerCase() === currentQ.correctAnswer.toLowerCase();
    const answerRecord = {
      questionIndex: currentIndex,
      question: currentQ.question,
      options: currentQ.options,
      selectedOption,
      correctAnswer: currentQ.correctAnswer,
      isCorrect,
      explanation: currentQ.explanation,
    };

    setUserAnswers((prev) => {
      const updated = [...prev];
      updated[currentIndex] = answerRecord;
      return updated;
    });
    userAnswersRef.current[currentIndex] = answerRecord;
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex < totalQ - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Quiz completed! Pass collected user answers to results view
      onCompleteQuiz(userAnswersRef.current);
    }
  };

  return (
    <div className="quiz-container">
      {/* Meta Header */}
      <div className="quiz-meta">
        <span className="card-counter-tag">
          QUESTION {currentIndex + 1} / {totalQ}
        </span>
        <span className="progress-percentage-tag">{progressPercent}% Progress</span>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      {/* Question Card */}
      <div className="quiz-card">
        <h2 className="quiz-question-text">{currentQ.question}</h2>

        {/* Options List */}
        <div className="quiz-options-grid">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === option;
            const isCorrectOption = option.toLowerCase() === currentQ.correctAnswer.toLowerCase();

            let optionClass = 'quiz-option-btn';
            if (isSelected) optionClass += ' selected';

            if (isSubmitted) {
              if (isCorrectOption) {
                optionClass += ' correct-answer';
              } else if (isSelected && !isCorrectOption) {
                optionClass += ' wrong-answer';
              } else {
                optionClass += ' disabled';
              }
            }

            return (
              <button
                key={idx}
                className={optionClass}
                onClick={() => handleSelectOption(option)}
                disabled={isSubmitted}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{option}</span>
                {isSubmitted && isCorrectOption && <span className="option-badge">✓ Correct</span>}
                {isSubmitted && isSelected && !isCorrectOption && <span className="option-badge">✗ Wrong</span>}
              </button>
            );
          })}
        </div>

        {/* Answer Feedback Container */}
        {isSubmitted && (
          <div className={`quiz-feedback-box ${selectedOption.toLowerCase() === currentQ.correctAnswer.toLowerCase() ? 'feedback-correct' : 'feedback-wrong'}`}>
            <div className="feedback-header">
              {selectedOption.toLowerCase() === currentQ.correctAnswer.toLowerCase() ? (
                <span>🎉 Correct Answer!</span>
              ) : (
                <span>❌ Incorrect. Correct answer: <strong>{currentQ.correctAnswer}</strong></span>
              )}
            </div>
            <p className="feedback-explanation">
              <strong>Explanation:</strong> {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Action Controls */}
        <div className="quiz-actions">
          {!isSubmitted ? (
            <button
              className="btn btn-primary"
              onClick={handleSubmitAnswer}
              disabled={!selectedOption}
            >
              Submit Answer
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleNextQuestion}>
              {currentIndex === totalQ - 1 ? 'See Quiz Results 🏆' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
