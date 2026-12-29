/**
 * Builds the request object for Gemini's `ai.models.embedContent`.
 */
export const buildEmbeddingRequest = ({ model, text, taskType, dimensions }) => ({
  model,
  contents: text,
  config: {
    taskType,
    outputDimensionality: dimensions,
  },
});
