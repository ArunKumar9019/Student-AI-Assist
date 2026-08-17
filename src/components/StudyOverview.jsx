import React from 'react';

export default function StudyOverview({
  studySet,
  activeTab,
  onTabChange,
  onReset,
}) {
  return (
    <div className="study-overview-header">
      <div className="header-top-row">
        <button className="btn btn-back" onClick={onReset} title="Start over with a new topic">
          ← Back to Generator
        </button>
        <span className="study-set-badge">✨ AI Generated Study Set</span>
      </div>

      <h1 className="study-title">{studySet.title}</h1>
      {studySet.description && <p className="study-description">{studySet.description}</p>}

      {/* Mode Navigation Tabs */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'flashcards' ? 'active' : ''}`}
          onClick={() => onTabChange('flashcards')}
        >
          🎴 Flashcards ({studySet.flashcards?.length || 0})
        </button>
        <button
          className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => onTabChange('quiz')}
        >
          📝 Quiz ({studySet.quiz?.length || 0})
        </button>
      </div>
    </div>
  );
}
