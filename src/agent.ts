export interface AgentMessage {
  role: "user" | "agent";
  content: string;
}

export interface AgentConfig {
  name: string;
  greeting: string;
}

const DEFAULT_CONFIG: AgentConfig = {
  name: "MinimalAgent",
  greeting: "Hello! I'm a minimal agent. Type a message and I'll echo it back. Type 'quit' to exit.",
};

export class Agent {
  private config: AgentConfig;
  private history: AgentMessage[] = [];

  constructor(config: Partial<AgentConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  get name(): string {
    return this.config.name;
  }

  get greeting(): string {
    return this.config.greeting;
  }

  getHistory(): ReadonlyArray<AgentMessage> {
    return this.history;
  }

  process(input: string): string {
    const trimmed = input.trim();

    this.history.push({ role: "user", content: trimmed });

    let response: string;

    if (trimmed.toLowerCase() === "hello") {
      response = `Hello! I'm ${this.config.name}. How can I help you?`;
    } else if (trimmed.toLowerCase() === "history") {
      response = `Conversation has ${this.history.length} message(s) so far.`;
    } else if (trimmed.toLowerCase() === "name") {
      response = `My name is ${this.config.name}.`;
    } else if (trimmed === "") {
      response = "I didn't catch that. Could you say something?";
    } else {
      response = `You said: "${trimmed}"`;
    }

    this.history.push({ role: "agent", content: response });
    return response;
  }

  reset(): void {
    this.history = [];
  }
}
