import { createAgent } from "./agent";
import { input } from "@inquirer/prompts";

const agent = createAgent();

const main = (async () => {
  let query = await input({ message: "You: " });

  while (true) {
    const response = agent.query({ message: query });

    while (true) {
      const message = await response.next();
      if (message.done) break;
      if (message.value.type === "content_block_delta") {
        if (message.value.delta.type === "text_delta") {
          process.stdout.write(message.value.delta.text);
        }
      }
    }

    console.log();
    query = await input({ message: "You: " });
  }
})();

/**
 * AI Agent from Scratch
 *
 * This file outlines the core parts of a simple AI agent.
 * Each section will be implemented step by step.
 */

// ============================================================
// PART 1: LLM Client
// ============================================================
// - Call an LLM API (e.g. Anthropic Claude) with a prompt
// - Parse the response
// - Handle streaming vs non-streaming responses
// - Manage API keys and configuration

// ============================================================
// PART 2: Message History / Conversation Memory
// ============================================================
// - Maintain a list of messages (system, user, assistant)
// - Append new messages as the conversation progresses
// - Truncate or summarize when context gets too long

// ============================================================
// PART 3: Tool Definitions
// ============================================================
// - Define a "Tool" interface: name, description, parameters schema, execute function
// - Create a registry of available tools
// - Example tools: file read/write, web search, shell command, calculator

// ============================================================
// PART 4: Tool Calling / Parsing
// ============================================================
// - Send tool definitions to the LLM alongside the conversation
// - Parse the LLM's response to detect tool use requests
// - Extract tool name and arguments from the response

// ============================================================
// PART 5: Tool Execution
// ============================================================
// - Look up the requested tool in the registry
// - Validate the arguments
// - Execute the tool and capture the result (or error)
// - Format the result back into a message for the LLM

// ============================================================
// PART 6: The Agent Loop
// ============================================================
// - Core loop: send messages -> get response -> check for tool calls
//   - If tool call: execute tool, append result, loop again
//   - If plain text: return the final answer to the user
// - Handle max iterations / runaway loops

// ============================================================
// PART 7: User Interface (CLI)
// ============================================================
// - Read user input from stdin
// - Display assistant responses
// - Support multi-turn conversation
// - Graceful exit

// ============================================================
// PART 8 (Stretch): Enhancements
// ============================================================
// - Streaming output (token by token)
// - Better error handling and retries
// - System prompt configuration
// - Logging / observability
// - Multi-agent orchestration
