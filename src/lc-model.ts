//npm i @langchain/groq
//npm i @langchain/google-genai
//npm i @langchain/openai
//npm i @langchain/antropic
//All done, only groq working as of now

import { ChatOpenAI } from "@langchain/openai";
import { loadEnv } from "./env";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import { ChatAnthropic } from "@langchain/anthropic";

export type Provider = "openai" | "gemini" | "groq" | "antropic";

export function createChatModel(): { provider: Provider; model: any } {
  loadEnv();
  const forced = (process.env.PROVIDER || "").toLowerCase();
  const hasOpenAi = !!process.env.OPENAI_API_KEY;
  const hasGemini = !!process.env.GOOGLE_GEMINI_API_KEY; //has
  const hasGroq = !!process.env.GROQ_API_KEY; //has
  const hasAntropic = !!process.env.ANTHROPIC_API_KEY; //has

  const base = { temperature: 0 as const };

  if (forced === "openai" || (!forced && hasOpenAi)) {
    return {
      provider: "openai",
      model: new ChatOpenAI({
        model: "gpt-4o-mini",
        ...base,
      }),
    };
  }

  if (forced === "gemini" || (!forced && hasGemini)) {
    return {
      provider: "gemini",
      model: new ChatGoogleGenerativeAI({
        model: "gemini-2.0-flash-lite",
        ...base,
      }),
    };
  }

  if (forced === "groq" || (!forced && hasGroq)) {
    return {
      provider: "groq",
      model: new ChatGroq({
        model: "llama-3.1-8b-instant",
        ...base,
      }),
    };
  }

  if (forced === "antropic" || (!forced && hasAntropic)) {
    return {
      provider: "antropic",
      model: new ChatAnthropic({
        model: "claude-3-5-sonnet-20241022",
        ...base,
      }),
    };
  }
  return {
    provider: "groq",
    model: new ChatGroq({
      model: "llama-3.1-8b-instant",
      ...base,
    }),
  };
}
