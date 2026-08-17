import React from 'react';

export default function ErrorState({ error, onRetry, onReset }) {
  const errorMessage = typeof error === 'string' 
    ? error 
    : error?.message || "Couldn't generate your study set. Please try again.";

  return (
    <div className="error-card">
      <div className="error-icon-badge">❌</div>
      <h2 className="error-title">Generation Error</h2>
      <p className="error-description">{errorMessage}</p>

      <div className="error-actions">
        {onRetry && (
          <button className="btn btn-primary" onClick={onRetry}>
            🔄 Try Again
          </button>
        )}
        {onReset && (
          <button className="btn btn-secondary" onClick={onReset}>
            ✏️ Try Different Topic
          </button>
        )}
      </div>
    </div>
  );
}
