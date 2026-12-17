/* Quick smoke test for the generated Dialogflow engine. */
"use strict";
const assert = require("assert");
const { createEngine } = require("./engine");

const e = createEngine();
const cases = [
  ["hello", "Welcome to CareerGuide AI"],
  ["Explore careers", "career paths I can guide you through"],
  ["Tell me about Data Analyst", "Data Analyst"],
  ["Skill roadmap for Android Developer", "beginner-friendly skill roadmap"],
  ["Show learning resources for ML", "AI resources"],
  ["Interview prep for Frontend Developer", "technical interview focus areas"],
  ["Resume structure", "resume structure"],
  ["Suggest a career for me", "Question 1 of 5"],
  ["B.Tech CSE", "branch or specialization"]
];

for (const [input, expected] of cases) {
  const out = e.handle(input).text;
  assert(out.includes(expected), `Expected "${expected}" in reply to "${input}"`);
  console.log(`PASS  ${input}`);
}
const fresh = createEngine();
assert(fresh.handle("asdkjh qwerty").text.includes("couldn't understand your question"));
console.log("PASS  fallback (fresh session)");
console.log("All engine smoke tests passed.");
