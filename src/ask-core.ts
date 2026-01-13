import { createChatModel } from "./lc-model";
import { AskResult, AskResultSchema } from "./schema";

export async function askStructure(query: string): Promise<AskResult> {
  const { provider, model } = createChatModel();

  //keep the instruction brief so that the schema that we have created is going to  stay
  //visible to the model
  const system =
    "You are a concise assistant and you're gonna Return only the requested JSON.";
  const user =
    `Summarize for a beginner : \n` +
    `"${query}" \n` +
    `Return fields: summary(short paragraph from 2 to 200 max characters), confidence(0-1)`;

  const structuredMessage = model.withStructuredOutput(AskResultSchema);

  const result = await structuredMessage.invoke([
    {
      role: "system",
      content: system,
    },
    {
      role: "user",
      content: user,
    },
  ]);
  return result;
}
