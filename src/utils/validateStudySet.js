/**
 * Validates and sanitizes the study set structure returned by the LLM.
 * Ensures strict runtime type checking so the React frontend never crashes on missing fields.
 *
 * Expected Schema:
 * {
 *   title: string,
 *   description: string,
 *   flashcards: [{ question: string, answer: string }],
 *   quiz: [{ question: string, options: string[], correctAnswer: string, explanation: string }]
 * }
 */
export function validateStudySet(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { isValid: false, reason: 'Response is not a valid JSON object.' };
  }

  // 1. Validate Title
  if (typeof data.title !== 'string' || !data.title.trim()) {
    return { isValid: false, reason: 'Missing or invalid "title" string.' };
  }

  // 2. Validate Flashcards
  if (!Array.isArray(data.flashcards) || data.flashcards.length < 5 || data.flashcards.length > 8) {
    return { isValid: false, reason: '"flashcards" must be an array containing between 5 and 8 items.' };
  }

  const validFlashcards = [];
  for (let i = 0; i < data.flashcards.length; i++) {
    const card = data.flashcards[i];
    if (!card || typeof card !== 'object') {
      return { isValid: false, reason: `Flashcard #${i + 1} is not an object.` };
    }

    const question = typeof card.question === 'string' ? card.question.trim() : '';
    const answer = typeof card.answer === 'string' ? card.answer.trim() : '';

    if (!question || !answer) {
      return { isValid: false, reason: `Flashcard #${i + 1} is missing a valid question or answer.` };
    }

    validFlashcards.push({ question, answer });
  }

  // 3. Validate Quiz
  if (!Array.isArray(data.quiz) || data.quiz.length < 4 || data.quiz.length > 6) {
    return { isValid: false, reason: '"quiz" must be an array containing between 4 and 6 items.' };
  }

  const validQuiz = [];
  for (let i = 0; i < data.quiz.length; i++) {
    const q = data.quiz[i];
    if (!q || typeof q !== 'object') {
      return { isValid: false, reason: `Quiz question #${i + 1} is not an object.` };
    }

    const question = typeof q.question === 'string' ? q.question.trim() : '';
    if (!question) {
      return { isValid: false, reason: `Quiz question #${i + 1} is missing text.` };
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      return { isValid: false, reason: `Quiz question #${i + 1} must have exactly 4 options.` };
    }

    const options = q.options.map((opt) => (typeof opt === 'string' ? opt.trim() : String(opt))).filter(Boolean);
    if (options.length !== 4) {
      return { isValid: false, reason: `Quiz question #${i + 1} options are invalid or empty.` };
    }

    const correctAnswer = typeof q.correctAnswer === 'string' ? q.correctAnswer.trim() : '';
    if (!correctAnswer) {
      return { isValid: false, reason: `Quiz question #${i + 1} missing correctAnswer.` };
    }

    // Check that correctAnswer exists in options (case insensitive or exact match)
    const matchIndex = options.findIndex((opt) => opt.toLowerCase() === correctAnswer.toLowerCase());
    if (matchIndex === -1) {
      return { isValid: false, reason: `Quiz question #${i + 1} correctAnswer "${correctAnswer}" is not in options list.` };
    }

    const explanation = typeof q.explanation === 'string' ? q.explanation.trim() : 'No explanation provided.';

    validQuiz.push({
      question,
      options,
      correctAnswer: options[matchIndex], // normalize to exact option casing
      explanation,
    });
  }

  return {
    isValid: true,
    data: {
      title: data.title.trim(),
      description: typeof data.description === 'string' ? data.description.trim() : '',
      flashcards: validFlashcards,
      quiz: validQuiz,
    },
  };
}
