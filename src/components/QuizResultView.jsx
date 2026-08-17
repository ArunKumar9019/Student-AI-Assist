import React from 'react';

export default function QuizResultView({ results, totalQuestions, onRetryFull, onRetryWrongOnly, onNewTopic }) {
  const correctCount = results.filter((r) => r.isCorrect).length;
  const wrongCount = totalQuestions - correctCount;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  // Filter questions that were answered incorrectly
  const wrongQuestions = results
    .filter((r) => !r.isCorrect)
    .map((r) => ({
      question: r.question,
      options: r.options,
      correctAnswer: r.correctAnswer,
      explanation: r.explanation,
    }));

  let gradeBadge = '🌟 Excellent!';
  let gradeColor = 'grade-green';
  if (percentage < 50) {
    gradeBadge = '📚 Keep Practicing!';
    gradeColor = 'grade-red';
  } else if (percentage < 80) {
    gradeBadge = '👍 Good Effort!';
    gradeColor = 'grade-yellow';
  }

  return (
    <div className="quiz-result-card">
      <div className="result-header">
        <div className={`result-score-circle ${gradeColor}`}>
          <span className="score-num">{percentage}%</span>
          <span className="score-label">Score</span>
        </div>
        <h2 className="result-title">Quiz Completed!</h2>
        <p className={`grade-badge ${gradeColor}`}>{gradeBadge}</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        <div className="stat-box stat-correct">
          <span className="stat-value">{correctCount}</span>
          <span className="stat-label">Correct</span>
        </div>
        <div className="stat-box stat-wrong">
          <span className="stat-value">{wrongCount}</span>
          <span className="stat-label">Incorrect</span>
        </div>
        <div className="stat-box stat-total">
          <span className="stat-value">{totalQuestions}</span>
          <span className="stat-label">Total Questions</span>
        </div>
      </div>

      {/* Question Review Accordion / Summary */}
      <div className="review-section">
        <h3 className="review-heading">Question Performance Summary</h3>
        <div className="review-list">
          {results.map((item, idx) => (
            <div key={idx} className={`review-item ${item.isCorrect ? 'review-pass' : 'review-fail'}`}>
              <div className="review-item-header">
                <span className="review-status-icon">{item.isCorrect ? '✅' : '❌'}</span>
                <span className="review-question">Q{idx + 1}: {item.question}</span>
              </div>
              <div className="review-item-details">
                <div>Your answer: <strong>{item.selectedOption}</strong></div>
                {!item.isCorrect && <div>Correct answer: <strong className="txt-green">{item.correctAnswer}</strong></div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="result-actions">
        <button className="btn btn-secondary" onClick={onRetryFull}>
          🔄 Retry Full Quiz
        </button>

        {wrongCount > 0 && (
          <button 
            className="btn btn-primary" 
            onClick={() => onRetryWrongOnly(wrongQuestions)}
          >
            🎯 Retry {wrongCount} Wrong Question{wrongCount > 1 ? 's' : ''} Only
          </button>
        )}

        <button className="btn btn-outline" onClick={onNewTopic}>
          ✏️ New Topic
        </button>
      </div>
    </div>
  );
}
