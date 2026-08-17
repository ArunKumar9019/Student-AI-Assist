import React, { useState, useEffect } from 'react';

const LOADING_STEPS = [
  'Connecting to AI model...',
  'Analyzing your study prompt...',
  'Structuring key concepts & definitions...',
  'Drafting interactive flashcards...',
  'Formulating multiple-choice quiz questions...',
  'Validating JSON schema & safety checks...',
];

export default function LoadingState({ topic }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-card">
      <div className="spinner-container">
        <div className="spinner-ring"></div>
        <div className="spinner-sparkle">✨</div>
      </div>
      <h2 className="loading-title">Generating your study set...</h2>
      <p className="loading-topic">Topic: "{topic}"</p>
      
      <div className="loading-step-box">
        <span className="pulse-dot"></span>
        <span className="step-text">{LOADING_STEPS[stepIndex]}</span>
      </div>

      <div className="loading-progress-bar">
        <div className="loading-progress-fill"></div>
      </div>
    </div>
  );
}
