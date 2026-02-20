import { describe, it, expect, beforeEach } from "vitest";
import { Agent } from "../src/agent.js";

describe("Agent", () => {
  let agent: Agent;

  beforeEach(() => {
    agent = new Agent();
  });

  it("should have a default name", () => {
    expect(agent.name).toBe("MinimalAgent");
  });

  it("should accept a custom name", () => {
    const custom = new Agent({ name: "TestBot" });
    expect(custom.name).toBe("TestBot");
  });

  it("should return a greeting", () => {
    expect(agent.greeting).toContain("minimal agent");
  });

  it("should echo back user input", () => {
    const response = agent.process("test message");
    expect(response).toBe('You said: "test message"');
  });

  it("should respond to 'hello'", () => {
    const response = agent.process("hello");
    expect(response).toContain("Hello!");
    expect(response).toContain("MinimalAgent");
  });

  it("should respond to 'name'", () => {
    const response = agent.process("name");
    expect(response).toContain("MinimalAgent");
  });

  it("should handle empty input", () => {
    const response = agent.process("");
    expect(response).toContain("didn't catch that");
  });

  it("should track conversation history", () => {
    agent.process("first");
    agent.process("second");
    const history = agent.getHistory();
    expect(history).toHaveLength(4); // 2 user + 2 agent messages
    expect(history[0]).toEqual({ role: "user", content: "first" });
    expect(history[1]).toEqual({ role: "agent", content: 'You said: "first"' });
  });

  it("should report history count", () => {
    agent.process("msg1");
    const response = agent.process("history");
    expect(response).toContain("3"); // 2 from msg1 + 1 user "history"
  });

  it("should reset history", () => {
    agent.process("test");
    agent.reset();
    expect(agent.getHistory()).toHaveLength(0);
  });

  it("should trim whitespace from input", () => {
    const response = agent.process("  hello  ");
    expect(response).toContain("Hello!");
  });
});
