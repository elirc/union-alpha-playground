// One-shot call: node once.mjs "your question here"
import { getKey } from "./key.mjs";
const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${getKey()}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "stealth/union-alpha",
    messages: [{ role: "user", content: process.argv.slice(2).join(" ") || "Say hello in five words." }],
  }),
});
const data = await res.json();
console.log(data.choices?.[0]?.message?.content ?? JSON.stringify(data, null, 2));
