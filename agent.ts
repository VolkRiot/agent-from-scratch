import Anthropic from "@anthropic-ai/sdk";
import createMemory from "./memory";

export const createAgent = () => {
  const agent = new Anthropic({
    apiKey: process.env["ANTHROPIC_API_KEY"], // This is the default and can be omitted
  });
  const memories = createMemory();

  async function* query({ message }: { message: string }) {
    memories.add({ role: "user", content: message });

    const response = await agent.messages.create({
      max_tokens: 1024,
      messages: memories.getMemories(),
      model: "claude-opus-4-6",
      stream: true,
    });

    for await (const chunk of response) {
      yield chunk;
    }

    // yield "END";
    // if (content?.type === "text") {
    //   memories.add({ role: "assistant", content: content.text });
    // }

    // return response;
  }

  return { query };
};

// {
//   model: "claude-opus-4-6",
//   id: "msg_01JmThNFQUoo7TW9oPZRJ4Nt",
//   type: "message",
//   role: "assistant",
//   content: [
//     {
//       type: "text",
//       text: "Hello Misha! 👋 Nice to meet you! How are you doing today? Is there anything I can help you with?",
//     }
//   ],
//   stop_reason: "end_turn",
//   stop_sequence: null,
//   usage: {
//     input_tokens: 16,
//     cache_creation_input_tokens: 0,
//     cache_read_input_tokens: 0,
//     cache_creation: {
//       ephemeral_5m_input_tokens: 0,
//       ephemeral_1h_input_tokens: 0,
//     },
//     output_tokens: 32,
//     service_tier: "standard",
//     inference_geo: "global",
//   },
//   _request_id: "req_011CYNE1QkRguAdbGeovebuR",
// }
