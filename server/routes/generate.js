import express from 'express';
import { generateStudySetFromAI } from '../services/aiService.js';
import { validateStudySet } from '../../src/utils/validateStudySet.js';

const router = express.Router();

/**
 * POST /api/generate
 * Body: { topic: string }
 */
router.post('/generate', async (req, res) => {
  const { topic } = req.body;

  // 1. Validate Input Presence
  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    return res.status(400).json({
      error: 'Invalid Input',
      message: 'Please provide a valid study topic or request prompt.',
    });
  }

  const cleanTopic = topic.trim();

  try {
    // 2. Call LLM Service
    const rawAiOutput = await generateStudySetFromAI(cleanTopic);

    // 3. Validate Structured Output
    const validation = validateStudySet(rawAiOutput);
    if (!validation.isValid) {
      console.warn('[Validation Warning]: LLM output failed schema verification:', validation.reason);
      return res.status(422).json({
        error: 'Malformed AI Response',
        message: 'The AI model returned output that did not match the expected schema.',
        details: validation.reason,
      });
    }

    // 4. Return Validated Study Set
    return res.status(200).json({
      success: true,
      studySet: validation.data,
    });
  } catch (err) {
    console.error('[Route Error /api/generate]:', err);
    return res.status(500).json({
      error: 'API Failure',
      message: err.message || "Couldn't generate your study set. Please try again.",
    });
  }
});

export default router;
