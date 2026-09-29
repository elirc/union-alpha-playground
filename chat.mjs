// Interactive chat with OpenRouter's free Union Alpha model. No dependencies.
// Run:  node chat.mjs            (key comes from the OPENROUTER_API_KEY env var)
import readline from "node:readline";

import { getKey } from "./key.mjs";
const KEY = getKey();
if (!KEY) { console.error("OPENROUTER_API_KEY is not set."); process.exit(1); }

const MODEL = "stealth/union-alpha";
const messages = [{ role: "system", content: "You are a helpful assistant." }];

async function ask(userText) {
  messages.push({ role: "user", content: userText });
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, messages, stream: true }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);

  // Stream server-sent events and print tokens as they arrive.
  let reply = "", buf = "";
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n"); buf = lines.pop();
    for (const line of lines) {
      if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
      const tok = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content ?? "";
      process.stdout.write(tok); reply += tok;
    }
  }
  process.stdout.write("\n\n");
  messages.push({ role: "assistant", content: reply });
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log(`Chatting with ${MODEL}. Type "exit" to quit.\n`);
const loop = () => rl.question("you> ", async (q) => {
  if (q.trim().toLowerCase() === "exit") return rl.close();
  try { await ask(q); } catch (e) { console.error("Error:", e.message); }
  loop();
});
loop();
