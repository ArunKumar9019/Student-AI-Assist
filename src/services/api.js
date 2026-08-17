/**
 * API Service for communicating with the backend.
 * Uses native fetch and accepts an AbortSignal to cancel stale/outdated HTTP requests.
 */
export async function fetchStudySet(topic, signal) {
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic }),
      signal, // Attach AbortController signal
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || `Server responded with status ${response.status}`);
    }

    if (!data.success || !data.studySet) {
      throw new Error('Malformed or empty study set payload received from server.');
    }

    return data.studySet;
  } catch (error) {
    if (error.name === 'AbortError') {
      // Re-throw AbortError so frontend caller can identify and ignore stale response
      throw error;
    }
    throw new Error(error.message || "Couldn't generate your study set. Please try again.");
  }
}
