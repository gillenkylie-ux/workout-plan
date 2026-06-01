import { useState } from "react";

const plan = {
  phases: [
    {
      number: 1,
      name: "Foundation",
      months: "Month 1",
      color: "#C8A97E",
      accent: "#F5ECD7",
      focus: "Build movement patterns, establish routine, activate muscles",
      weeks: [
        {
          label: "Weeks 1–4",
          schedule: [
            { day: "Mon", type: "Strength", label: "Full Body A", icon: "💪" },
            { day: "Tue", type: "Walk", label: "30–40 min brisk walk", icon: "🚶‍♀️" },
            { day: "Wed", type: "Strength", label: "Full Body B", icon: "💪" },
            { day: "Thu", type: "Walk", label: "30 min walk + 10 min stretch", icon: "🚶‍♀️" },
            { day: "Fri", type: "Strength", label: "Full Body A", icon: "💪" },
            { day: "Sat", type: "Walk", label: "45–60 min easy walk", icon: "🚶‍♀️" },
            { day: "Sun", type: "Rest", label: "Rest / gentle yoga", icon: "🧘‍♀️" },
          ]
        }
      ],
      workouts: [
        {
          name: "Full Body A",
          exercises: [
            { name: "Goblet Squat (dumbbell)", sets: "3×10–12", note: "Drive knees out" },
            { name: "Push-Up", sets: "3×8–10", note: "Modify on knees if needed" },
            { name: "Dumbbell Romanian Deadlift", sets: "3×10", note: "Hinge at hips" },
            { name: "Bent-Over Dumbbell Row", sets: "3×10 each", note: "Squeeze shoulder blade" },
            { name: "Glute Bridge", sets: "3×15", note: "Pause at top" },
            { name: "Plank Hold", sets: "3×20–30 sec", note: "Neutral spine" },
          ]
        },
        {
          name: "Full Body B",
          exercises: [
            { name: "Reverse Lunge (dumbbell)", sets: "3×10 each", note: "Step back, not forward" },
            { name: "Dumbbell Shoulder Press", sets: "3×10–12", note: "Core tight" },
            { name: "Resistance Band Hip Thrust", sets: "3×15", note: "Band above knees" },
            { name: "Dumbbell Bicep Curl", sets: "3×12", note: "Slow lower" },
            { name: "Tricep Dip (chair)", sets: "3×10", note: "Elbows back" },
            { name: "Dead Bug", sets: "3×8 each side", note: "Low back flat" },
          ]
        }
      ]
    },
    {
      number: 2,
      name: "Build",
      months: "Month 2",
      color: "#8E6BAA",
      accent: "#EDE5F5",
      focus: "Increase volume & intensity, introduce supersets, longer walks",
      weeks: [
        {
          label: "Weeks 5–8",
          schedule: [
            { day: "Mon", type: "Strength", label: "Lower Body", icon: "💪" },
            { day: "Tue", type: "Walk", label: "45 min brisk walk", icon: "🚶‍♀️" },
            { day: "Wed", type: "Strength", label: "Upper Body", icon: "💪" },
            { day: "Thu", type: "Active", label: "30 min walk + core", icon: "🔥" },
            { day: "Fri", type: "Strength", label: "Full Body Superset", icon: "💪" },
            { day: "Sat", type: "Walk", label: "60 min power walk", icon: "🚶‍♀️" },
            { day: "Sun", type: "Rest", label: "Rest / stretch", icon: "🧘‍♀️" },
          ]
        }
      ],
      workouts: [
        {
          name: "Lower Body",
          exercises: [
            { name: "Dumbbell Sumo Squat", sets: "4×12", note: "Wide stance, toes out" },
            { name: "Bulgarian Split Squat", sets: "3×10 each", note: "Rear foot elevated" },
            { name: "Dumbbell Deadlift", sets: "4×10", note: "Flat back throughout" },
            { name: "Band Lateral Walk", sets: "3×15 each", note: "Band above knees" },
            { name: "Single-Leg Glute Bridge", sets: "3×12 each", note: "Drive through heel" },
            { name: "Calf Raise (dumbbell)", sets: "3×15", note: "Full range of motion" },
          ]
        },
        {
          name: "Upper Body",
          exercises: [
            { name: "Dumbbell Chest Press (floor)", sets: "4×10–12", note: "Elbows 45° from body" },
            { name: "Dumbbell Row", sets: "4×10 each", note: "Row to hip, not armpit" },
            { name: "Arnold Press", sets: "3×10", note: "Rotate at top" },
            { name: "Band Pull-Apart", sets: "3×15", note: "Keep arms straight" },
            { name: "Hammer Curl", sets: "3×12", note: "Neutral grip" },
            { name: "Overhead Tricep Extension", sets: "3×12", note: "Elbows close to head" },
          ]
        },
        {
          name: "Full Body Superset",
          exercises: [
            { name: "Squat + Shoulder Press (DB)", sets: "3×10", note: "Superset A1+A2" },
            { name: "Deadlift + Bent Row (DB)", sets: "3×10", note: "Superset B1+B2" },
            { name: "Lunge + Bicep Curl (DB)", sets: "3×10 each", note: "Superset C1+C2" },
            { name: "Plank + Band Row", sets: "3×12", note: "Superset D1+D2" },
          ]
        }
      ]
    },
    {
      number: 3,
      name: "Sculpt",
      months: "Month 3",
      color: "#5A8A6A",
      accent: "#E2F0E6",
      focus: "Progressive overload, metabolic circuits, peak conditioning",
      weeks: [
        {
          label: "Weeks 9–12",
          schedule: [
            { day: "Mon", type: "Strength", label: "Lower Body Heavy", icon: "💪" },
            { day: "Tue", type: "Walk", label: "50 min brisk walk", icon: "🚶‍♀️" },
            { day: "Wed", type: "Strength", label: "Upper Body + Core", icon: "💪" },
            { day: "Thu", type: "Active", label: "Walk + metabolic circuit", icon: "🔥" },
            { day: "Fri", type: "Strength", label: "Full Body Circuit", icon: "💪" },
            { day: "Sat", type: "Walk", label: "60–75 min walk", icon: "🚶‍♀️" },
            { day: "Sun", type: "Rest", label: "Rest / mobility", icon: "🧘‍♀️" },
          ]
        }
      ],
      workouts: [
        {
          name: "Lower Body Heavy",
          exercises: [
            { name: "Dumbbell Squat (heavy)", sets: "4×8", note: "Heavier than month 2" },
            { name: "Bulgarian Split Squat (DB)", sets: "4×8 each", note: "Add weight progressively" },
            { name: "Romanian Deadlift (DB)", sets: "4×10", note: "Full hip hinge" },
            { name: "Band Clamshell", sets: "3×20 each", note: "Rotate hip open" },
            { name: "Weighted Glute Bridge", sets: "4×15", note: "DB on hips" },
            { name: "Wall Sit", sets: "3×45 sec", note: "Thighs parallel to floor" },
          ]
        },
        {
          name: "Upper Body + Core",
          exercises: [
            { name: "Push-Up Variation (incline/decline)", sets: "4×12", note: "Progress angle" },
            { name: "Dumbbell Row (heavy)", sets: "4×10 each", note: "Full range" },
            { name: "Lateral Raise (DB)", sets: "3×15", note: "Slight bend in elbow" },
            { name: "Face Pull (band)", sets: "3×15", note: "Pull to forehead" },
            { name: "Hollow Body Hold", sets: "3×30 sec", note: "Lower back pressed down" },
            { name: "Russian Twist (DB)", sets: "3×20 total", note: "Feet elevated" },
          ]
        },
        {
          name: "Full Body Circuit",
          exercises: [
            { name: "Squat Jump (or Squat pulse)", sets: "3×15", note: "Explosive or slow" },
            { name: "Dumbbell Swing", sets: "3×15", note: "Hip hinge power" },
            { name: "Push-Up to Row", sets: "3×10", note: "Alternate arms" },
            { name: "Reverse Lunge + Knee Drive", sets: "3×10 each", note: "Balance challenge" },
            { name: "Band Glute Kickback", sets: "3×15 each", note: "Squeeze glute at top" },
            { name: "Plank to Down Dog", sets: "3×10", note: "Flow between positions" },
          ]
        }
      ]
    }
  ],
  nutrition: [
    { icon: "🥩", title: "Protein First", tip: "Aim for 0.7–1g per lb of bodyweight daily. Prioritize eggs, chicken, Greek yogurt, legumes, cottage cheese." },
    { icon: "💧", title: "Hydration", tip: "Drink at least 2L of water daily. Add electrolytes on strength days." },
    { icon: "🌾", title: "Complex Carbs", tip: "Time carbs around workouts. Oats, rice, sweet potato, fruit for energy and recovery." },
    { icon: "🥑", title: "Healthy Fats", tip: "Don't fear fat. Avocado, nuts, olive oil support hormones and satiety." },
    { icon: "📉", title: "Mild Deficit", tip: "For fat loss, aim for a 200–300 calorie deficit. Too much slows muscle building." },
    { icon: "😴", title: "Sleep & Recovery", tip: "7–9 hours sleep is non-negotiable. This is when your body actually recomps." },
  ]
};

const typeColors = {
  Strength: { bg: "#2D2D2D", text: "#fff" },
  Walk: { bg: "#5A8A6A", text: "#fff" },
  Active: { bg: "#8E6BAA", text: "#fff" },
  Rest: { bg: "#E8E0D5", text: "#666" },
};

export default function RecompPlan() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeWorkout, setActiveWorkout] = useState(0);
  const [tab, setTab] = useState("schedule");

  const phase = plan.phases[activePhase];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#F9F6F1",
      minHeight: "100vh",
      color: "#2D2D2D",
      maxWidth: 700,
      margin: "0 auto",
      padding: "0 0 60px",
    }}>
      {/* Hero */}
      <div style={{
        background: "#2D2D2D",
        padding: "40px 28px 32px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 200, height: 200,
          borderRadius: "50%",
          background: "rgba(200,169,126,0.15)",
        }} />
        <div style={{
          fontSize: 11, letterSpacing: 4, color: "#C8A97E",
          textTransform: "uppercase", marginBottom: 10,
          fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 500,
        }}>
          3-Month Program
        </div>
        <h1 style={{
          fontSize: 32, fontWeight: 700, color: "#F9F6F1",
          lineHeight: 1.15, margin: "0 0 8px",
          letterSpacing: "-0.5px",
        }}>
          Body Recomposition<br />
          <span style={{ color: "#C8A97E" }}>for Women</span>
        </h1>
        <p style={{
          color: "#aaa", fontSize: 14, margin: "12px 0 0",
          fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 300,
          lineHeight: 1.6,
        }}>
          Home-based · Dumbbells, Bands & Mat · 5–6 days/week · Walking included
        </p>
      </div>

      {/* Phase Tabs */}
      <div style={{ display: "flex", background: "#EDE9E2", borderBottom: "1px solid #D9D3C8" }}>
        {plan.phases.map((p, i) => (
          <button key={i} onClick={() => { setActivePhase(i); setActiveWorkout(0); setTab("schedule"); }}
            style={{
              flex: 1, padding: "14px 6px", border: "none", cursor: "pointer",
              background: activePhase === i ? "#F9F6F1" : "transparent",
              borderBottom: activePhase === i ? `3px solid ${p.color}` : "3px solid transparent",
              fontFamily: "'Helvetica Neue', sans-serif",
              transition: "all 0.2s",
            }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: p.color, textTransform: "uppercase", fontWeight: 600 }}>
              Phase {p.number}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#2D2D2D", fontFamily: "'Georgia', serif" }}>
              {p.name}
            </div>
            <div style={{ fontSize: 11, color: "#888", fontFamily: "sans-serif" }}>{p.months}</div>
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 20px 0" }}>
        {/* Phase focus */}
        <div style={{
          background: phase.accent,
          borderLeft: `3px solid ${phase.color}`,
          padding: "12px 16px", marginBottom: 20,
          borderRadius: "0 6px 6px 0",
        }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: phase.color, fontFamily: "sans-serif", fontWeight: 600, marginBottom: 3 }}>
            Phase Focus
          </div>
          <div style={{ fontSize: 14, color: "#333", fontFamily: "'Georgia', serif", lineHeight: 1.5 }}>
            {phase.focus}
          </div>
        </div>

        {/* Sub tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
          {["schedule", "workouts"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "7px 18px", border: `1.5px solid ${tab === t ? phase.color : "#D0C8BE"}`,
              borderRadius: 20, background: tab === t ? phase.color : "transparent",
              color: tab === t ? "#fff" : "#666",
              fontSize: 12, fontFamily: "sans-serif", fontWeight: 600,
              textTransform: "capitalize", letterSpacing: 1, cursor: "pointer",
              transition: "all 0.2s",
            }}>
              {t}
            </button>
          ))}
        </div>

        {/* Schedule */}
        {tab === "schedule" && (
          <div>
            <div style={{ fontSize: 13, color: "#888", fontFamily: "sans-serif", marginBottom: 12 }}>
              {phase.weeks[0].label}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {phase.weeks[0].schedule.map((d, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: "#fff", borderRadius: 10, padding: "12px 16px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                }}>
                  <div style={{
                    width: 40, fontSize: 11, fontWeight: 700,
                    color: "#888", fontFamily: "sans-serif",
                    textTransform: "uppercase", letterSpacing: 1, flexShrink: 0,
                  }}>
                    {d.day}
                  </div>
                  <div style={{
                    fontSize: 18, width: 28, textAlign: "center", flexShrink: 0,
                  }}>{d.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, fontFamily: "sans-serif", color: "#2D2D2D" }}>
                      {d.label}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, padding: "3px 9px",
                    borderRadius: 10, letterSpacing: 0.5, fontFamily: "sans-serif",
                    background: typeColors[d.type]?.bg || "#eee",
                    color: typeColors[d.type]?.text || "#333",
                    textTransform: "uppercase",
                  }}>
                    {d.type}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workouts */}
        {tab === "workouts" && (
          <div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
              {phase.workouts.map((w, i) => (
                <button key={i} onClick={() => setActiveWorkout(i)} style={{
                  padding: "6px 14px", border: `1.5px solid ${activeWorkout === i ? phase.color : "#D0C8BE"}`,
                  borderRadius: 16, background: activeWorkout === i ? phase.color : "transparent",
                  color: activeWorkout === i ? "#fff" : "#555",
                  fontSize: 12, fontFamily: "sans-serif", fontWeight: 600, cursor: "pointer",
                  transition: "all 0.2s",
                }}>
                  {w.name}
                </button>
              ))}
            </div>
            <div>
              {phase.workouts[activeWorkout].exercises.map((ex, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "13px 0",
                  borderBottom: i < phase.workouts[activeWorkout].exercises.length - 1 ? "1px solid #EDE9E2" : "none",
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: "50%",
                    background: phase.accent, border: `1.5px solid ${phase.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700, color: phase.color, flexShrink: 0,
                    fontFamily: "sans-serif",
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, fontFamily: "sans-serif", color: "#2D2D2D", marginBottom: 2 }}>
                      {ex.name}
                    </div>
                    <div style={{ fontSize: 12, color: "#888", fontFamily: "sans-serif" }}>
                      {ex.note}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 12, fontWeight: 700, color: phase.color,
                    fontFamily: "sans-serif", background: phase.accent,
                    padding: "3px 10px", borderRadius: 8, whiteSpace: "nowrap",
                  }}>
                    {ex.sets}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nutrition */}
      <div style={{ padding: "28px 20px 0" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#C8A97E", textTransform: "uppercase", fontFamily: "sans-serif", fontWeight: 600, marginBottom: 4 }}>
          Nutrition & Recovery
        </div>
        <h2 style={{ fontSize: 20, margin: "0 0 16px", fontFamily: "'Georgia', serif" }}>
          Fuel the Recomp
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {plan.nutrition.map((n, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 10, padding: "14px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{n.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "sans-serif", marginBottom: 4, color: "#2D2D2D" }}>
                {n.title}
              </div>
              <div style={{ fontSize: 12, color: "#666", fontFamily: "sans-serif", lineHeight: 1.5 }}>
                {n.tip}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div style={{ margin: "24px 20px 0", background: "#2D2D2D", borderRadius: 14, padding: "20px 20px" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#C8A97E", textTransform: "uppercase", fontFamily: "sans-serif", fontWeight: 600, marginBottom: 10 }}>
          Key Principles
        </div>
        {[
          "Progressive overload: add weight or reps each week when the last set feels easy.",
          "Walking is training — don't skip it. It aids recovery and burns fat gently.",
          "Rest 60–90 sec between sets for strength; 30 sec for circuits.",
          "Track workouts in a notebook. Seeing progress is the best motivation.",
          "Results appear in weeks 6–10. Trust the process in month 1.",
        ].map((tip, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
            <div style={{ color: "#C8A97E", fontSize: 14, marginTop: 1, flexShrink: 0 }}>→</div>
            <div style={{ fontSize: 13, color: "#ccc", fontFamily: "sans-serif", lineHeight: 1.5 }}>
              {tip}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
