import React from 'react';

export default function EmptyResultState({ onReset }) {
  return (
    <div className="error-card empty-result-card">
      <div className="error-icon-badge">📭</div>
      <h2 className="error-title">No Study Items Returned</h2>
      <p className="error-description">
        The AI response did not contain any valid flashcards or quiz questions. Please try refining your study prompt.
      </p>

      <div className="error-actions">
        <button className="btn btn-primary" onClick={onReset}>
          ✏️ Try Another Prompt
        </button>
      </div>
    </div>
  );
}
