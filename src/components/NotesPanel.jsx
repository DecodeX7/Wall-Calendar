import { useState, useEffect, useRef } from "react";
import { format, differenceInDays } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const ANTHROPIC_API_KEY = "k2mKGInI7uxZuIYtGNEbfWmq1wZifA3S";
const LINE_H = 28; // px — must match lineHeight below

const CHIPS = [
  "Things to do this month?",
  "Packing list for my trip",
  "Best local food to try?",
  "Weather tips?",
];

// Colour palette
const C = {
  paper:   "#faf8f3",
  ink:     "#2a2520",
  ink2:    "#6a6058",
  ink3:    "#a09880",
  wire:    "#e8e0d0",
  orange:  "#e8652a",
  orangeL: "#fff0e6",
  orangeB: "#f0c0a0",
  blue:    "#3b7dd8",
  red:     "#e03030",
};

export default function NotesPanel({ currentDate, startDate, endDate, monthHolidays }) {
  const monthKey = format(currentDate, "yyyy-MM");
  const [note, setNote]         = useState("");
  const [tab, setTab]           = useState("notes");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading]   = useState(false);
  const [aiError, setAiError]       = useState("");
  const aiBoxRef = useRef(null);

  useEffect(() => {
    setNote(localStorage.getItem(`cal-note-${monthKey}`) || "");
  }, [monthKey]);
  useEffect(() => {
    localStorage.setItem(`cal-note-${monthKey}`, note);
  }, [note, monthKey]);

  const dayCount = startDate && endDate ? differenceInDays(endDate, startDate) : null;

  // ── Claude API ─────────────────────────────────────────────────────────────
  const askClaude = async () => {
  const q = aiPrompt.trim();
  if (!q || aiLoading) return;
  setAiLoading(true);
  setAiError("");
  setAiResponse("");

  const ctx = [
    startDate && endDate
      ? `Selected: ${format(startDate, "dd MMM yyyy")} → ${format(endDate, "dd MMM yyyy")} (${dayCount} days).`
      : "No date range selected.",
    monthHolidays.length
      ? `Holidays: ${monthHolidays.map((h) => h.name).join(", ")}.`
      : "No public holidays this month.",
    `Month: ${format(currentDate, "MMMM yyyy")}.`,
  ].join(" ");

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDGdVTX6dPl3KRZ7Dv7IL3aupKlYh92EAk`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a friendly, concise trip-planning assistant inside a calendar app. Reply in under 160 words. Use short bullet points. Be warm, specific, and practical.\n\nContext: ${ctx}\n\nQuestion: ${q}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty response");
    setAiResponse(text);
  } catch (e) {
    setAiError(e.message || "Something went wrong");
  } finally {
    setAiLoading(false);
  }
};

  const onKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); askClaude(); } };

  // ── Tab list ───────────────────────────────────────────────────────────────
  const TABS = [
    { id: "notes",    label: "Notes" },
    { id: "holidays", label: monthHolidays.length ? `Holidays (${monthHolidays.length})` : "Holidays" },
    { id: "ai",       label: "✦ AI" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0, background: C.paper }}>

      {/* ── Header ── */}
      <div style={{ padding: "20px 20px 14px", borderBottom: `1px solid ${C.wire}`, flexShrink: 0 }}>
        <h3 style={{ fontFamily: "'Georgia',serif", fontSize: "1.35rem", fontWeight: 900, color: C.ink, lineHeight: 1 }}>
          Planner
        </h3>
        <p style={{ fontSize: 12, color: C.ink3, marginTop: 4 }}>
          {format(currentDate, "MMMM yyyy")}
        </p>

        {/* Range pill */}
        <AnimatePresence>
          {startDate && endDate && (
            <motion.div
              key="range"
              initial={{ opacity: 0, y: 6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                marginTop: 10,
                background: C.orangeL,
                border: `1px solid ${C.orangeB}`,
                borderRadius: 14,
                padding: "10px 13px",
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.orange, flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#c04818" }}>
                  {format(startDate, "dd MMM")} → {format(endDate, "dd MMM yyyy")}
                </span>
              </div>
              <p style={{ fontSize: 11, color: "#d06828", marginTop: 3, paddingLeft: 14 }}>
                {dayCount} day{dayCount !== 1 ? "s" : ""} selected
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Tabs ── */}
      <div style={{ display: "flex", borderBottom: `1px solid ${C.wire}`, flexShrink: 0, background: "#f5f2ec" }}>
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                padding: "10px 4px",
                fontSize: 11,
                fontWeight: 600,
                border: "none",
                borderBottom: active ? `2.5px solid ${C.orange}` : "2.5px solid transparent",
                background: active ? C.paper : "transparent",
                color: active ? C.orange : C.ink3,
                cursor: "pointer",
                transition: "all 0.18s",
                letterSpacing: "0.01em",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ── NOTES TAB ── */}
      {tab === "notes" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "14px", gap: 8, minHeight: 0 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.ink3, flexShrink: 0 }}>
            Monthly Notes
          </p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your plans, reminders, ideas..."
            style={{
              flex: 1,
              width: "100%",
              minHeight: 0,
              resize: "none",
              border: `1.5px solid ${C.wire}`,
              borderRadius: 16,
              background: "#fff",
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: "13px",
              color: C.ink,
              outline: "none",
              transition: "border-color 0.2s",
              // Lined paper — paddingTop must equal backgroundPositionY
              paddingTop: `${LINE_H / 2}px`,
              paddingBottom: "12px",
              paddingLeft: "14px",
              paddingRight: "14px",
              lineHeight: `${LINE_H}px`,
              backgroundImage: `repeating-linear-gradient(
                to bottom,
                transparent 0px,
                transparent ${LINE_H - 1}px,
                #f0ece2 ${LINE_H - 1}px,
                #f0ece2 ${LINE_H}px
              )`,
              backgroundPositionY: `${LINE_H / 2}px`,
              backgroundSize: `100% ${LINE_H}px`,
            }}
            onFocus={(e) => (e.target.style.borderColor = C.orange)}
            onBlur={(e)  => (e.target.style.borderColor = C.wire)}
          />
          <div style={{ display: "flex", justifyContent: "space-between", flexShrink: 0 }}>
            <span style={{ fontSize: 10, color: "#c8c0b0" }}>Auto-saved</span>
            <span style={{ fontSize: 10, color: "#c8c0b0" }}>{note.length} chars</span>
          </div>
        </div>
      )}

      {/* ── HOLIDAYS TAB ── */}
      {tab === "holidays" && (
        <div style={{ flex: 1, overflowY: "auto", padding: "14px" }}>
          {monthHolidays.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 32, textAlign: "center" }}>
              <span style={{ fontSize: 36 }}>🎉</span>
              <p style={{ fontSize: 13, fontWeight: 700, color: C.ink2 }}>No public holidays</p>
              <p style={{ fontSize: 12, color: C.ink3 }}>in {format(currentDate, "MMMM yyyy")} for India</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.ink3, marginBottom: 4 }}>
                {format(currentDate, "MMMM")} Holidays
              </p>
              {monthHolidays.map((h, i) => (
                <motion.div
                  key={h.day}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 12px",
                    borderRadius: 14,
                    background: "#fff5f5",
                    border: "1px solid #fdd8d8",
                  }}
                >
                  {/* Date badge */}
                  <div style={{
                    flexShrink: 0,
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "linear-gradient(135deg,#e03030,#f05050)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 3px 10px rgba(224,48,48,0.3)",
                  }}>
                    <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, letterSpacing: "0.06em", lineHeight: 1 }}>
                      {format(currentDate, "MMM").toUpperCase()}
                    </span>
                    <span style={{ color: "#fff", fontSize: 16, fontWeight: 900, lineHeight: 1.2 }}>
                      {String(h.day).padStart(2, "0")}
                    </span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: C.ink, lineHeight: 1.3 }}>{h.name}</p>
                    <p style={{ fontSize: 11, color: "#e05050", marginTop: 2 }}>Public Holiday · India</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── AI PLANNER TAB ── */}
      {tab === "ai" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "14px", gap: 10, minHeight: 0 }}>

          {/* Response area */}
          <div
            ref={aiBoxRef}
            style={{
              flex: 1,
              overflowY: "auto",
              borderRadius: 16,
              border: `1.5px solid ${C.wire}`,
              background: "#fff",
              padding: "14px",
              minHeight: 0,
            }}
          >
            {aiLoading ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, height: "100%", minHeight: 80 }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }}
                      style={{ width: 8, height: 8, borderRadius: "50%", background: C.orange }}
                    />
                  ))}
                </div>
                <p style={{ fontSize: 12, color: C.ink3 }}>Claude is thinking…</p>
              </div>
            ) : aiError ? (
              <div style={{ padding: 12, borderRadius: 12, background: "#fff5f5", border: "1px solid #fdd8d8" }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: C.red, marginBottom: 4 }}>Something went wrong</p>
                <p style={{ fontSize: 11, color: "#e06060" }}>{aiError}</p>
              </div>
            ) : aiResponse ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ fontSize: 12, color: C.ink, lineHeight: 1.7, whiteSpace: "pre-wrap" }}
              >
                {aiResponse}
              </motion.div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, height: "100%", minHeight: 80, textAlign: "center" }}>
                <span style={{ fontSize: 28 }}>✦</span>
                <p style={{ fontSize: 13, fontWeight: 700, color: C.ink2 }}>AI Trip Planner</p>
                <p style={{ fontSize: 11, color: C.ink3 }}>Ask me about {format(currentDate, "MMMM")}, your trip, packing, or local tips!</p>
              </div>
            )}
          </div>

          {/* Chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, flexShrink: 0 }}>
            {CHIPS.map((s) => (
              <button
                key={s}
                onClick={() => setAiPrompt(s)}
                style={{
                  fontSize: 10,
                  padding: "4px 10px",
                  borderRadius: 20,
                  border: `1px solid ${C.orangeB}`,
                  background: C.orangeL,
                  color: "#c04818",
                  cursor: "pointer",
                  fontWeight: 600,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#ffe0c8"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = C.orangeL; }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input row */}
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask your AI Planner…"
              style={{
                flex: 1,
                fontSize: 12,
                padding: "10px 14px",
                borderRadius: 14,
                border: `1.5px solid ${C.wire}`,
                background: "#fff",
                color: C.ink,
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = C.orange)}
              onBlur={(e) => (e.target.style.borderColor = C.wire)}
            />
            <button
              onClick={askClaude}
              disabled={aiLoading || !aiPrompt.trim()}
              style={{
                padding: "10px 16px",
                borderRadius: 14,
                border: "none",
                background: aiLoading || !aiPrompt.trim()
                  ? "#e8d8c8"
                  : "linear-gradient(135deg,#e8652a,#f08030)",
                color: aiLoading || !aiPrompt.trim() ? "#a09880" : "#fff",
                fontSize: 12,
                fontWeight: 700,
                cursor: aiLoading || !aiPrompt.trim() ? "not-allowed" : "pointer",
                flexShrink: 0,
                boxShadow: aiLoading || !aiPrompt.trim() ? "none" : "0 3px 10px rgba(232,101,42,0.4)",
                transition: "all 0.2s",
              }}
            >
              {aiLoading ? "…" : "Ask ↗"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}