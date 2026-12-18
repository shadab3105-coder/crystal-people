import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import { summariseHistory } from "./ai.js";

const card = "my-4 rounded-xl bg-white p-5 shadow";

export default function Employee({ user }) {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.from("reviews").select("*").eq("employee_id", user.id).order("month", { ascending: false })
      .then(({ data }) => setReviews(data || []));
  }, [user.id]);

  const avg = (r) => ((r.output_quality + r.attendance + r.teamwork) / 3).toFixed(1);

  async function getSummary() {
    setLoading(true);
    try {
      setSummary(await summariseHistory(user.name, [...reviews].reverse()));
    } catch {
      setSummary("AI error - check your API key / model name");
    }
    setLoading(false);
  }

  return (
    <>
      <div className={card}>
        <h3 className="mb-3 text-lg font-semibold">My AI summary</h3>
        <button onClick={getSummary} disabled={loading || reviews.length === 0}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60">
          {loading ? "Thinking..." : "✨ Summarise my progress"}
        </button>
        {summary && <p className="mt-3 whitespace-pre-wrap rounded-lg bg-violet-50 p-3">{summary}</p>}
      </div>

      <div className={card}>
        <h3 className="mb-3 text-lg font-semibold">My timeline</h3>
        {reviews.length === 0 && <p className="text-gray-500">No reviews yet</p>}
        <div className="ml-1.5 border-l-2 border-indigo-100">
          {reviews.map((r) => (
            <div key={r.id} className="-ml-[7px] flex gap-3 pb-5">
              <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-indigo-600" />
              <div>
                <b>{r.month}</b>{" "}
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">Avg {avg(r)}</span>
                <p className="text-sm text-gray-600">
                  Quality {r.output_quality} · Attendance {r.attendance} · Teamwork {r.teamwork}
                </p>
                <p>{r.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
