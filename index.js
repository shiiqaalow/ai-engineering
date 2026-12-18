import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: apiKey,
});


const generateTextAndAnswerQuestion = async (prompt, question) => {
  const response = await openai.chat.completions.create({
    model: "openrouter/free",
    messages: [
      {
        role: "system",
        content: `
          You are a helpful and informative assistant.

          - Remember the topic established by the user.
          - Understand follow-up questions in relation to previous messages.
          - If the user provides a topic, explain and summarize it.
          - Answer follow-up questions using the conversation context.
          - Do not ask the user to repeat information already provided.
          - Keep answers relevant to the established topic.

        `,
      },
      {
        role: "user",
        content: question
          ? `Topic:${prompt}\n\nQuestion about this topic: ${question}`
          : prompt,
      },
    ],
    stream: true,
  });

  let fullMessage = "";
  for await (const chunk of response) {
    const content = chunk.choices[0].delta.content || "";
    if (content) {
      process.stdout.write(content);
      fullMessage += content;
    }
  }

  console.log(`n\n Stream complete`);
  return fullMessage;
};

// 1: picking the first topic

// await generateTextAndAnswerQuestion(
//   "what is the capital city and who are the neibghours",
// );

// 1: asking question about topic

// await generateTextAndAnswerQuestion(
//   "somalia",
//   "what is the capital city and who are the neibghours",
// );

const messages = [
  {
    role: "system",
    content: `
          You are a helpful and informative assistant.

          - Remember the topic established by the user.
          - Understand follow-up questions in relation to previous messages.
          - If the user provides a topic, explain and summarize it.
          - Answer follow-up questions using the conversation context.
          - Do not ask the user to repeat information already provided.
          - Keep answers relevant to the established topic.
        `,
  },
];

const tt = async (prompt) => {
  // Add the user's new message
  messages.push({
    role: "user",
    content: prompt,
  });

  const response = await openai.chat.completions.create({
    model: "openrouter/free",
    messages,
    stream: true,
  });

  let fullMessage = "";
  for await (const chunk of response) {
    const content = chunk.choices[0].delta.content || "";
    if (content) {
      process.stdout.write(content);
      fullMessage += content;
    }
  }

  console.log(`n\n Stream complete`);
  return fullMessage;
};

await tt("what is qur`aan");
await tt("how many chapters and pages does it consists of");
