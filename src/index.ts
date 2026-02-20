import * as readline from "node:readline";
import { Agent } from "./agent.js";

function main(): void {
  const agent = new Agent();

  console.log(`\n${agent.greeting}\n`);

  const nonInteractive = !process.stdin.isTTY;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  rl.prompt();

  rl.on("line", (line: string) => {
    const input = line.trim();

    if (input.toLowerCase() === "quit") {
      console.log("Goodbye!");
      rl.close();
      return;
    }

    const response = agent.process(input);
    console.log(`${agent.name}: ${response}`);

    if (!nonInteractive) {
      rl.prompt();
    }
  });

  rl.on("close", () => {
    process.exit(0);
  });
}

main();
