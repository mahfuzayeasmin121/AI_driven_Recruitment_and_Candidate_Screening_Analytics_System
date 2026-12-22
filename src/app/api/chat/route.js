import { AIMessage, ToolMessage } from "@langchain/core/messages";


export async function POST(req) {
  if (!process.env.GROQ_API_KEY) return Response.json({ message: "Chat is unavailable." }, { status: 503 });
  const { agent } = await import("@/lib/ai/agent");
  const { messages } = await req.json();

  const response = await agent.invoke({
    messages,
  });

  const aiMessage = [...response.messages]
    .reverse()
    .find((m) => m instanceof AIMessage);

  const toolMessage = [...response.messages]
    .reverse()
    .find((m) => m instanceof ToolMessage);

  let toolResult = null;

  if (toolMessage) {
    const parsed = JSON.parse(toolMessage.content);

    toolResult = {
      type: "jobs",
      items: parsed.jobs.map((job) => ({
        ...job,
        url: `/job/details/${job.id}`,
      })),
    };
  }

  return Response.json({
    message: aiMessage?.content ?? "",
    toolResult,
  });
}
