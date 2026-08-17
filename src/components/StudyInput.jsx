import React, { useState } from 'react';

const PRESET_TOPICS = [
  'Java OOP for placement preparation',
  'React Hooks & State Management',
  'Database Indexing & Normalization',
  'Data Structures: Binary Trees & Graphs',
  'REST API Design & HTTP Status Codes',
];

export default function StudyInput({ onSubmit, isLoading }) {
  const [topic, setTopic] = useState('');
  const [inputError, setInputError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = topic.trim();
    if (!clean) {
      setInputError('Please enter a topic or study request before generating.');
      return;
    }
    setInputError('');
    onSubmit(clean);
  };

  const handleSelectPreset = (presetText) => {
    setTopic(presetText);
    setInputError('');
    onSubmit(presetText);
  };

  return (
    <div className="study-input-card">
      <div className="card-header-badge">🚀 AI Powered Learning</div>
      <h1 className="hero-title">What would you like to study today?</h1>
      <p className="hero-subtitle">
        Enter any subject, exam topic, or interview domain. We'll generate custom flashcards and a self-assessment quiz in seconds.
      </p>

      <form onSubmit={handleSubmit} className="input-form">
        <div className="textarea-wrapper">
          <textarea
            className={`topic-textarea ${inputError ? 'has-error' : ''}`}
            rows={4}
            placeholder="e.g. Teach me Java OOP for placement preparation. Generate 8 flashcards and a 5-question quiz."
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              if (inputError) setInputError('');
            }}
            disabled={isLoading}
          />
          {inputError && <div className="validation-error-msg">⚠️ {inputError}</div>}
        </div>

        <button type="submit" className="btn btn-primary btn-large" disabled={isLoading}>
          {isLoading ? 'Generating Study Set...' : 'Generate Study Set ✨'}
        </button>
      </form>

      <div className="presets-section">
        <span className="presets-label">Popular Interview Topics:</span>
        <div className="preset-pills">
          {PRESET_TOPICS.map((preset, index) => (
            <button
              key={index}
              type="button"
              className="preset-pill"
              onClick={() => handleSelectPreset(preset)}
              disabled={isLoading}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
