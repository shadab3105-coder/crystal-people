import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import { employees } from "./users.js";
import { draftFeedback } from "./ai.js";

const thisMonth = new Date().toISOString().slice(0, 7); // e.g. 2026-12
const scoreOptions = [1, 2, 3, 4, 5];

const card = "my-4 rounded-xl bg-white p-5 shadow";
const field = "mb-3 mt-1 w-full rounded-lg border border-gray-300 p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400";
const label = "block flex-1 text-sm text-gray-700";

export default function Manager() {
  const [employeeId, setEmployeeId] = useState(employees[0].id);
  const [month, setMonth] = useState(thisMonth);
  const [scores, setScores] = useState({ output_quality: 3, attendance: 3, teamwork: 3 });
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [recent, setRecent] = useState([]);

  const employee = employees.find((e) => e.id === employeeId);

  async function loadRecent() {
    const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(8);
    setRecent(data || []);
  }
  useEffect(() => { loadRecent(); }, []);

  function setScore(key, value) {
    setScores({ ...scores, [key]: Number(value) });
  }

// AI: turn rough notes into polished feedback
  async function useAI() {
    setAiLoading(true);
    setMsg("");
    try {
      const text = await draftFeedback({ name: employee.name, scores, notes: comment });
      setComment(text);
    } catch {
      setMsg("AI error - check your API key / model name");
    }
    setAiLoading(false);
  }

  async function submit(e) {
    e.preventDefault();
    if (!comment.trim()) return setMsg("Please write a comment");
    const { error } = await supabase.from("reviews").upsert(
      { employee_id: employee.id, employee_name: employee.name, month, ...scores, comment },
      { onConflict: "employee_id,month" }
    );
    if (error) return setMsg("Error: " + error.message);
    setMsg("Review submitted ✅");
    setComment("");
    loadRecent();
  }

  return (
    <>
      <div className={card}>
        <h3 className="mb-3 text-lg font-semibold">Score an employee</h3>
        <form onSubmit={submit}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className={label}>Employee
              <select className={field} value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
                {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </label>
            <label className={label}>Month
              <input className={field} type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {[["output_quality", "Output Quality"], ["attendance", "Attendance"], ["teamwork", "Teamwork"]].map(([key, text]) => (
              <label key={key} className={label}>{text}
                <select className={field} value={scores[key]} onChange={(e) => setScore(key, e.target.value)}>
                  {scoreOptions.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            ))}
          </div>

          <label className={label}>Comment (write rough notes, then improve them with AI)
            <textarea className={field} rows="4" value={comment} onChange={(e) => setComment(e.target.value)}
              placeholder="e.g. delivered the report late but quality was great, helps others" />
          </label>

          <div className="flex gap-3">
            <button type="button" onClick={useAI} disabled={aiLoading}
              className="rounded-lg bg-indigo-50 px-4 py-2.5 text-indigo-600 hover:bg-indigo-100 disabled:opacity-60">
              {aiLoading ? "Writing..." : "✨ AI: Draft feedback"}
            </button>
            <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700">
              Submit review
            </button>
          </div>
        </form>
        {msg && <p className="mt-3 text-sm text-gray-600">{msg}</p>}
      </div>

      <div className={card}>
        <h3 className="mb-3 text-lg font-semibold">Recent reviews</h3>
        {recent.length === 0 && <p className="text-gray-500">No reviews yet</p>}
        {recent.map((r) => (
          <p key={r.id} className="py-1 text-sm">
            <b>{r.employee_name}</b> · {r.month} · Q{r.output_quality} A{r.attendance} T{r.teamwork}
          </p>
        ))}
      </div>
    </>
  );
}
