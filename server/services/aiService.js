import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

/**
 * Service to interface with Google Gemini LLM API using @google/genai SDK.
 */

// Helper to sanitize potential markdown JSON codeblocks from LLM responses
function cleanJsonResponse(rawText) {
  let text = rawText.trim();
  if (text.startsWith('```json')) {
    text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (text.startsWith('```')) {
    text = text.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return text;
}

export async function generateStudySetFromAI(topic) {
  const apiKey = process.env.GEMINI_API_KEY;

  // Strict configuration check: Do NOT silently return mock data
  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    console.error('[AI Service Error] GEMINI_API_KEY is not configured in environment variables.');
    throw new Error('GEMINI_API_KEY is not configured. Please set a valid GEMINI_API_KEY in your .env file.');
  }

  console.log(`[AI Service] Calling Google Gemini API (gemini-3.6-flash) for topic: "${topic}"...`);

  // Initialize client with server-side environment variable
  const ai = new GoogleGenAI({
    apiKey: apiKey.trim(),
  });

  const prompt = `
You are an expert AI tutor. Create a comprehensive study set for the topic: "${topic}".

Generate a JSON object matching this exact structure:
{
  "title": "A short, crisp topic title (e.g. 'Java OOP Fundamentals')",
  "description": "A 1-2 sentence description summarizing the core study goal.",
  "flashcards": [
    {
      "question": "Clear, concise flashcard question",
      "answer": "Accurate, structured answer"
    }
  ],
  "quiz": [
    {
      "question": "Conceptual multiple-choice question",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Exact string match of one of the options",
      "explanation": "Clear explanation of why this option is correct"
    }
  ]
}

REQUIREMENTS:
1. Provide between 5 to 8 flashcards.
2. Provide between 4 to 6 multiple-choice quiz questions.
3. Every quiz question MUST have exactly 4 options.
4. "correctAnswer" MUST be an exact string match of one option.
5. Output valid raw JSON matching the schema.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = typeof response.text === 'string' ? response.text : String(response.text || '');
    const cleanedText = cleanJsonResponse(responseText);
    const parsedData = JSON.parse(cleanedText);

    console.log(`[AI Service] Successfully received and parsed response from Gemini API for topic: "${topic}".`);
    return parsedData;
  } catch (error) {
    console.error('[AI Service Error]:', error.message || error);
    throw new Error(`LLM Generation failed: ${error.message}`);
  }
}

/**
 * Realistic Mock Study Set Generator (only exported for explicit testing)
 */
export function getMockStudySet(topic) {
  const cleanTopic = topic.trim();
  
  return {
    title: `${cleanTopic} Study Set`,
    description: `Master key concepts and test your knowledge on ${cleanTopic} for interview preparation.`,
    flashcards: [
      {
        question: `What is the fundamental concept behind ${cleanTopic}?`,
        answer: `${cleanTopic} is a core computer science / software engineering domain designed to build scalable, maintainable systems through clean abstractions and structured logic.`
      },
      {
        question: `What is a primary advantage of using ${cleanTopic}?`,
        answer: `It improves code reusability, modularity, and reduces system complexity by enforcing separation of concerns.`
      },
      {
        question: `What common pitfall should developers avoid in ${cleanTopic}?`,
        answer: `Over-engineering and violating basic principles like single responsibility or premature optimization.`
      },
      {
        question: `How does memory management or state handling work in ${cleanTopic}?`,
        answer: `State is encapsulated within designated modules, minimizing side effects and ensuring thread-safe or predictable execution.`
      },
      {
        question: `What is a real-world interview question related to ${cleanTopic}?`,
        answer: `Interviewers often test trade-offs between performance vs readability, design patterns used, and practical edge-case debugging.`
      }
    ],
    quiz: [
      {
        question: `Which of the following best describes the main goal of ${cleanTopic}?`,
        options: [
          `To minimize hardware utilization`,
          `To structure logic and solve problems efficiently`,
          `To bypass compiler checks`,
          `To replace databases with local memory`
        ],
        correctAnswer: `To structure logic and solve problems efficiently`,
        explanation: `${cleanTopic} provides design principles to solve technical challenges in a structured, efficient manner.`
      },
      {
        question: `What happens when you violate encapsulation or scoping rules in ${cleanTopic}?`,
        options: [
          `Code becomes tightly coupled and harder to maintain`,
          `The program immediately triggers a hardware panic`,
          `Compilation speed increases by 50%`,
          `Security certificates automatically expire`
        ],
        correctAnswer: `Code becomes tightly coupled and harder to maintain`,
        explanation: `Proper encapsulation protects internal state and keeps system components decoupled.`
      },
      {
        question: `In an interview context, what is the best approach when asked about ${cleanTopic}?`,
        options: [
          `Memorize syntax definitions without understanding concepts`,
          `Explain core principles, mention trade-offs, and give concrete code examples`,
          `Claim that ${cleanTopic} is obsolete and unneeded`,
          `Refuse to answer unless given pseudo-code`
        ],
        correctAnswer: `Explain core principles, mention trade-offs, and give concrete code examples`,
        explanation: `Interviewers evaluate problem-solving process, deep conceptual clarity, and awareness of technical trade-offs.`
      },
      {
        question: `Which architectural pattern is most frequently paired with ${cleanTopic}?`,
        options: [
          `Monolithic assembly language`,
          `Component-based modular architecture`,
          `Unstructured spaghetti scripts`,
          `Manual register allocation`
        ],
        correctAnswer: `Component-based modular architecture`,
        explanation: `Modular component architecture provides clear boundaries and testability.`
      }
    ]
  };
}
