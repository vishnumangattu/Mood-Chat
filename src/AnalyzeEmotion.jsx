// src/analyzeEmotion.js
import Sentiment from "sentiment";

const sentiment = new Sentiment();

/**
 * Analyze the emotion of the given message
 * @param {string} text - the chat message
 * @returns {"happy" | "sad" | "neutral"}
 */
export const analyzeEmotion = (text) => {
  const result = sentiment.analyze(text);
  const score = result.score;

  if (score > 2) return "happy";
  if (score < -1) return "sad";
  return "neutral";
};

