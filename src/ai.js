// Free Gemini API (https://aistudio.google.com/app/apikey)
const KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = "gemini-3.5-flash-lite"; // if the model stops working, check AI Studio for the latest free model name
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`;

async function askAI(prompt) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
  });
  if (!res.ok) throw new Error("AI request failed");
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
}

// MANAGER side: scores + rough notes -> clear, kind, specific feedback
export function draftFeedback({ name, scores, notes }) {
  return askAI(`You are helping a manager write a monthly performance review.
Employee: ${name}
Scores (1-5): Output Quality ${scores.output_quality}, Attendance ${scores.attendance}, Teamwork ${scores.teamwork}.
Manager's rough notes: "${notes || "none"}"

Write a short review comment (max 90 words). Be specific, honest and constructive.
Mention one strength and one thing to improve. Do not invent facts, and do not promise any support, training or follow-up that the manager did not mention in the notes.
Plain text only.`);
}

// EMPLOYEE side: history -> trend summary + 2 action tips
export function summariseHistory(name, reviews) {
  const rows = reviews
    .map((r) => `${r.month}: quality ${r.output_quality}, attendance ${r.attendance}, teamwork ${r.teamwork}. Comment: ${r.comment || "-"}`)
    .join("\n");
  return askAI(`Here is the performance history of ${name}:
${rows}

In max 100 words, speak directly to the employee ("you"): 1) what trend you see, 2) their strongest area,
3) two concrete things to work on next month. Be encouraging but honest. Plain text only.`);
}
