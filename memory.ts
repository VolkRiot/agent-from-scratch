import type Anthropic from "@anthropic-ai/sdk";

interface Memory {
  role: "assistant" | "user";
  content: string;
}

const createMemory = () => {
  const memories: Memory[] = [];

  return {
    getMemories: () => memories,
    add(memory: Memory) {
      memories.push(memory);
    },
  };
};

export default createMemory;
