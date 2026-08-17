# AI Study Assistant ⚡

An AI-powered study assistant that generates topic-specific flashcards and multiple-choice quizzes from a user's study request.

Built as an internship assignment using React, Vite, Node.js, Express, and Google Gemini.

---

## ✨ Features

- Generate study material for any topic using AI
- Free-form study requests
- AI-generated flashcards with interactive flip cards
- Multiple-choice self-assessment quiz
- Instant answer feedback and explanations
- Quiz score and performance summary
- Retry the complete quiz
- Retry only incorrectly answered questions
- Loading, error, and empty-result states
- Protection against stale API responses
- Server-side Gemini API key handling
- Structured validation of AI-generated responses

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript / JSX
- CSS

### Backend
- Node.js
- Express

### AI
- Google Gemini API

### Validation
- Custom study-set validation using `validateStudySet.js`

---

## 🏗️ Project Structure

```text
AI-Study-Assistant/
│
├── server/
│   ├── routes/
│   │   └── generate.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── ...
│   └── index.js
│
├── src/
│   ├── components/
│   │   ├── StudyInput.jsx
│   │   ├── StudyOverview.jsx
│   │   ├── FlashcardView.jsx
│   │   ├── QuizView.jsx
│   │   ├── QuizResultView.jsx
│   │   ├── LoadingState.jsx
│   │   ├── ErrorState.jsx
│   │   └── EmptyResultState.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   └── validateStudySet.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js

