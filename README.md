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
└── vite.config.jsg















<!-- <!-- # AI Study Assistant ⚡

<!-- A high-performance, interview-ready React application that generates structured study sets (interactive flashcards & self-assessment quizzes) on any topic powered by LLM technology. Built as a Frontend Internship assignment. -->

/**---

## 🌟 Key Features

- **Free-Form Study Input**: Accepts custom topic prompts (e.g., *"Teach me Java OOP for placement preparation"*).
- **Structured AI Generation**: Interfaces with Google Gemini LLM API (with server-side & client-side JSON validation).
- **Interactive 3D Flashcards**: Flip cards to reveal answers, view card counters, and track study progress.
- **Self-Assessment Quiz**: Multiple-choice questions with answer locking (prevents duplicate submissions) and instant feedback explanations.
- **Dynamic Quiz Results**:
  - Score percentage and performance breakdown.
  - Option to **Retry Full Quiz**.
  - Option to **Retry Only Wrong Questions** (dynamically filters quiz items).
- **Stale Response Protection**: Utilizes `AbortController` in React to cancel/ignore outdated API requests if a user quickly submits a new prompt.
- **Graceful Mock Fallback**: Built-in mock study generator when no API key is provided, allowing instant evaluation out-of-the-box.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, JavaScript (JSX), Vanilla CSS (Custom Design System with Glassmorphic Dark UI & CSS Variables).
- **Backend**: Node.js, Express server (running on port 3001).
- **AI Integration**: `@google/generative-ai` (Google Gemini 1.5 Flash).
- **Validation**: Strict custom JSON schema validator (`validateStudySet.js`).

---

## 🏗️ Architecture & Request Flow

```
┌─────────────────────────────────────────────────────────┐
│                    Browser / Client                     │
│  [StudyInput] ──> submit prompt ──────────┐             │
│                                           │             │
│  [App.jsx] ──> AbortController cancel ───┤             │
│               previous request            │             │
└───────────────────────────────────────────┼─────────────┘
                                            │ HTTP POST /api/generate
┌───────────────────────────────────────────▼─────────────┐
│                    Express Backend                      │
│  1. Check input presence & string type                  │
│  2. Read GEMINI_API_KEY from process.env                │
│  3. Call AI Service (gemini-1.5-flash / mock fallback)  │
│  4. Validate JSON Schema via validateStudySet()         │
└───────────────────────────────────────────┬─────────────┘
                                            │
                                  Valid JSON Payload
                                            │
┌───────────────────────────────────────────▼─────────────┐
│                    Browser / Client                     │
│  State: SUCCESS                                         │
│  Render: [StudyOverview]                                │
│         ├── [FlashcardView] (3D Flip & Counter)         │
│         └── [QuizView] ──> [QuizResultView]             │
└─────────────────────────────────────────────────────────┘
```

---

## 🔒 Security & Environment Setup

The Gemini API key is **NEVER** exposed to the frontend. All AI communication takes place exclusively on the Express backend.

### Environment Variable Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and set your API key:
   ```env
   PORT=3001
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

> **Note**: If `GEMINI_API_KEY` is left blank, the application will automatically enter **Mock Fallback Mode**, generating realistic study sets so you can test all UI flows instantly without API setup.

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Steps

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Environment** (Runs Express backend & Vite frontend concurrently):
   ```bash
   npm run dev
   ```
   - Frontend client will run on `http://localhost:3000`
   - Express backend will run on `http://localhost:3001`

3. **Production Build**:
   ```bash
   npm run build
   ```

---

## 🧪 How to Use the Application

1. Open `http://localhost:3000`.
2. Type a topic into the input area or select one of the **Popular Interview Topics** pill buttons (e.g. *"Java OOP for placement preparation"*).
3. Click **Generate Study Set ✨**.
4. Interactive Study Session:
   - **Flashcards Tab**: Click any card or the **Flip Answer** button to reveal the answer. Use **Previous** / **Next** to navigate cards.
   - **Quiz Tab**: Select your answer for each multiple-choice question and click **Submit Answer** to see immediate explanations.
   - **Quiz Results**: Review your score percentage and correct/incorrect breakdown. Click **Retry Only Wrong Questions** to drill down on weak areas.

---

## 💡 Technical Interview Q&A / Architecture Deep-Dive

### 1. How does the AI request work?
The frontend sends a `POST /api/generate` request containing `{ topic }`. The Express server intercepts the call, reads `GEMINI_API_KEY` from `process.env`, and calls `gemini-1.5-flash` with a system prompt instructing the model to output raw JSON matching our schema.

### 2. How is structured output validated?
We enforce double-layered validation using `validateStudySet.js`:
- `title`: Must be a non-empty string.
- `flashcards`: Must be an array of length between 5 and 8 items, each containing non-empty `question` & `answer` strings.
- `quiz`: Must be an array of length between 4 and 6 items, each containing a question, exactly 4 options, a `correctAnswer` that explicitly matches one option string, and an `explanation`.

### 3. How are bad or malformed AI outputs handled?
If the LLM returns invalid JSON or violates the required schema, `validateStudySet` returns `{ isValid: false, reason: "..." }`. The backend sends a `422 Unprocessable Entity` status. The frontend catches this and transitions cleanly to `UI_STATE.ERROR`, displaying a helpful error message and a **Try Again** button without crashing the app.

### 4. How are stale responses prevented?
In `App.jsx`, we use `useRef` to hold an instance of `AbortController`. When `handleGenerate` is called:
```js
if (abortControllerRef.current) {
  abortControllerRef.current.abort(); // Cancels previous pending request
}
const controller = new AbortController();
abortControllerRef.current = controller;
```
If an older request finishes after a newer prompt was submitted, its promise rejects with an `AbortError` which we silently ignore, preventing race conditions or stale state overwrites.

### 5. How does flashcard and quiz state work?
- **Flashcards**: State holds `currentIndex` and boolean `isFlipped`.
- **Quiz**: State holds `currentIndex`, `selectedOption`, `isSubmitted` (locks options to prevent double submissions), and `userAnswers` array.
- **Wrong Answer Retry**: The results screen filters `results.filter(r => !r.isCorrect)` into a new array of questions and re-initializes `QuizView` using React's `key` prop to reset local state cleanly.

### 6. Why is the API key kept on the backend?
Exposing API keys in client-side code allows malicious users to inspect network headers or bundle source code to steal credentials, leading to quota depletion or billing abuse. Storing keys on the backend in environment variables ensures security.

---

## 🤖 AI Usage Disclosure

During development, AI tools (Google Gemini) were used for:
- Initial project planning assistance.
- Designing prompt structure and JSON schema constraints.
- Drafting sample test data.

All core component logic, validation logic, state machine design, error boundaries, styling, and architectural decisions were reviewed, refined, and authored to adhere to strict quality standards.

---

## ⏱️ Development Details

- **Total Time Spent**: ~3.5 hours
- **Known Limitations**:
  - Currently relies on single-turn generation (no multi-turn chat history, strictly scoped to single study sets as per assignment requirements).
  - Uses in-memory state (study sets are lost on full browser page refresh).

---

## 🔮 Possible Future Enhancements (Post-Interview)

- LocalStorage caching for generated study sets.
- Export study sets to PDF or Anki flashcard format.
- Audio text-to-speech for reading flashcards out loud. -->
**/ -->