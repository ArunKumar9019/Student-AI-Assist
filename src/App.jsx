import React, { useState, useRef } from 'react';
import StudyInput from './components/StudyInput';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import EmptyResultState from './components/EmptyResultState';
import StudyOverview from './components/StudyOverview';
import FlashcardView from './components/FlashcardView';
import QuizView from './components/QuizView';
import QuizResultView from './components/QuizResultView';
import { fetchStudySet } from './services/api';

// Enumerate explicit UI state constants to prevent state machine ambiguities
const UI_STATE = {
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  EMPTY_RESULT: 'EMPTY_RESULT',
};

export default function App() {
  const [uiState, setUiState] = useState(UI_STATE.IDLE);
  const [currentTopic, setCurrentTopic] = useState('');
  const [studySet, setStudySet] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Tab & Quiz Execution States
  const [activeTab, setActiveTab] = useState('flashcards'); // 'flashcards' | 'quiz' | 'quiz_results'
  const [activeQuizQuestions, setActiveQuizQuestions] = useState([]);
  const [quizResults, setQuizResults] = useState([]);

  // Ref for tracking active HTTP request to cancel stale responses
  const abortControllerRef = useRef(null);

  const handleGenerate = async (topic) => {
    // 1. Cancel any active in-flight request to prevent race conditions & stale state overwrites
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 2. Instantiate new AbortController for this request
    const controller = new AbortController();
    abortControllerRef.current = controller;

    // 3. Update state to loading
    setCurrentTopic(topic);
    setUiState(UI_STATE.LOADING);
    setErrorMessage('');

    try {
      const data = await fetchStudySet(topic, controller.signal);

      // Check if result is empty
      if (!data.flashcards?.length && !data.quiz?.length) {
        setUiState(UI_STATE.EMPTY_RESULT);
        return;
      }

      setStudySet(data);
      setActiveQuizQuestions(data.quiz || []);
      setQuizResults([]);
      setActiveTab('flashcards');
      setUiState(UI_STATE.SUCCESS);
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('[App] Previous request was aborted for newer prompt:', topic);
        return; // Stale response ignored
      }

      console.error('[App Error]:', err);
      setErrorMessage(err.message || "Couldn't generate your study set. Please try again.");
      setUiState(UI_STATE.ERROR);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const handleResetToInput = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setUiState(UI_STATE.IDLE);
    setStudySet(null);
    setErrorMessage('');
  };

  const handleRetrySameTopic = () => {
    if (currentTopic) {
      handleGenerate(currentTopic);
    } else {
      handleResetToInput();
    }
  };

  // Quiz Event Handlers
  const handleQuizComplete = (results) => {
    setQuizResults(results);
    setActiveTab('quiz_results');
  };

  const handleRetryFullQuiz = () => {
    if (studySet?.quiz) {
      setActiveQuizQuestions(studySet.quiz);
      setQuizResults([]);
      setActiveTab('quiz');
    }
  };

  const handleRetryWrongOnly = (wrongQuestions) => {
    setActiveQuizQuestions(wrongQuestions);
    setQuizResults([]);
    setActiveTab('quiz');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-container" onClick={handleResetToInput} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">⚡</div>
          <span className="logo-text">AI Study Assistant</span>
        </div>
      </header>

      <main className="app-main-content">
        {/* State 1: IDLE / Input State */}
        {uiState === UI_STATE.IDLE && (
          <StudyInput onSubmit={handleGenerate} isLoading={false} />
        )}

        {/* State 2: LOADING State */}
        {uiState === UI_STATE.LOADING && (
          <LoadingState topic={currentTopic} />
        )}

        {/* State 3: ERROR State */}
        {uiState === UI_STATE.ERROR && (
          <ErrorState
            error={errorMessage}
            onRetry={handleRetrySameTopic}
            onReset={handleResetToInput}
          />
        )}

        {/* State 4: EMPTY_RESULT State */}
        {uiState === UI_STATE.EMPTY_RESULT && (
          <EmptyResultState onReset={handleResetToInput} />
        )}

        {/* State 5: SUCCESS State */}
        {uiState === UI_STATE.SUCCESS && studySet && (
          <div className="study-session-view">
            <StudyOverview
              studySet={studySet}
              activeTab={activeTab}
              onTabChange={(tab) => {
                if (tab === 'quiz' && quizResults.length > 0) {
                  // If quiz was already finished, show quiz results when clicking Quiz tab
                  setActiveTab('quiz_results');
                } else {
                  setActiveTab(tab);
                }
              }}
              onReset={handleResetToInput}
            />

            <div className="session-content">
              {activeTab === 'flashcards' && (
                <FlashcardView
                  flashcards={studySet.flashcards}
                  onFinishCards={() => setActiveTab('quiz')}
                />
              )}

              {activeTab === 'quiz' && (
                <QuizView
                  key={activeQuizQuestions.map((q) => q.question).join('-')} // key forces component remount on retry
                  quizQuestions={activeQuizQuestions}
                  onCompleteQuiz={handleQuizComplete}
                />
              )}

              {activeTab === 'quiz_results' && (
                <QuizResultView
                  results={quizResults}
                  totalQuestions={activeQuizQuestions.length}
                  onRetryFull={handleRetryFullQuiz}
                  onRetryWrongOnly={handleRetryWrongOnly}
                  onNewTopic={handleResetToInput}
                />
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>AI Study Assistant • Built with React, Vite & Express • Internship Assignment</p>
      </footer>
    </div>
  );
}
