import OpenAI from "openai";
import config from "../config/index.js";
import logger from "../utils/logger.util.js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generatePasswordService = async ({
  profession,
  rangeValue,
  separator,
}) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      logger.error("OpenAI API key is not configured");
      throw new Error("OpenAI API key is not configured");
    }

    const prompt = `Generate exactly ${rangeValue} unique words that are strongly associated with ${profession}. Join them using "${separator}" as the only separator. Output only a single line containing the password string, with no additional text, prefixes, or suffixes.`;

    const completion = await openai.completions.create({
      model: "gpt-3.5-turbo-instruct",
      prompt,
      max_tokens: 150,
      temperature: 0.7,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
    });

    if (!completion.choices?.[0]?.text) {
      throw new Error("Invalid response from OpenAI");
    }

    const password = completion.choices[0].text.trim();
    const words = password.split(separator);

    // Validate password format
    if (words.length !== rangeValue) {
      logger.error(
        `Invalid password format. Expected ${rangeValue} words, got ${words.length}`
      );
      throw new Error("Generated password format is invalid");
    }

    return password;
  } catch (error) {
    logger.error("OpenAI service error:", {
      message: error.message,
      response: error.response?.data,
      stack: error.stack,
    });

    // Provide more specific error messages
    if (error.response?.status === 429) {
      throw new Error("Rate limit exceeded. Please try again later.");
    } else if (error.response?.status === 401) {
      throw new Error("Authentication error with AI service.");
    } else if (error.code === "ECONNREFUSED" || error.code === "ECONNRESET") {
      throw new Error("Network error. Please check your connection.");
    }

    throw new Error("Failed to generate password using AI service");
  }
};
