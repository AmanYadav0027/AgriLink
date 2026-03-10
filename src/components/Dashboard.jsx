import { useState, useEffect } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');

  :root {
    --green-950: #0a1f0e;
    --green-900: #14381a;
    --green-800: #1c5225;
    --green-700: #256b30;
    --green-600: #2d8a3e;
    --green-500: #38a84f;
    --green-400: #5ec974;
    --green-300: #8ddc9e;
    --green-100: #d6f5dc;
    --green-50:  #edfaf0;
    --amber-500: #d97706;
    --amber-400: #f59e0b;
    --amber-300: #fbbf24;
    --amber-100: #fef3c7;
    --cream-100: #fdf8ef;
    --cream-200: #f7edd8;
    --brown-600: #7c4a1e;
    --text-primary: #1a2e1c;
    --text-secondary: #3d5c40;
    --text-muted: #7a9b7e;
    --card-bg: #ffffff;
    --card-border: #d4e8d6;
    --sidebar-bg: #0f2a14;
    --page-bg: #f4f9f0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--page-bg); font-family: 'Nunito', sans-serif; color: var(--text-primary); }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes slideInL { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:translateX(0); } }
  @keyframes popIn    { from { opacity:0; transform:scale(0.82); } to { opacity:1; transform:scale(1); } }
  @keyframes growBar  { from { width:0; } to { width:var(--bw); } }
  @keyframes pulseDot { 0%,100% { box-shadow:0 0 0 0 rgba(56,168,79,.5); } 50% { box-shadow:0 0 0 7px rgba(56,168,79,0); } }
  @keyframes leafF    { 0%,100% { transform:translateY(0) rotate(-4deg); } 50% { transform:translateY(-9px) rotate(4deg); } }
  @keyframes shimmer  { 0% { background-position:-400px 0; } 100% { background-position:400px 0; } }
  @keyframes spinSlow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }

  .anim-fade-up  { animation: fadeUp   .52s cubic-bezier(.22,1,.36,1) both; }
  .anim-fade-in  { animation: fadeIn   .38s ease both; }
  .anim-slide-l  { animation: slideInL .44s cubic-bezier(.22,1,.36,1) both; }
  .anim-pop      { animation: popIn    .55s cubic-bezier(.34,1.56,.64,1) both; }
  .leaf-float    { animation: leafF    3.2s ease-in-out infinite; }

  .d1{animation-delay:.05s} .d2{animation-delay:.10s} .d3{animation-delay:.15s}
  .d4{animation-delay:.20s} .d5{animation-delay:.25s} .d6{animation-delay:.30s}
  .d7{animation-delay:.35s} .d8{animation-delay:.40s}

  .card {
    background: var(--card-bg);
    border: 1.5px solid var(--card-border);
    border-radius: 16px;
    transition: box-shadow .22s ease, border-color .22s ease, transform .22s ease;
  }
  .card:hover {
    border-color: var(--green-400);
    box-shadow: 0 10px 36px rgba(56,168,79,.13);
    transform: translateY(-3px);
  }

  .nav-item {
    display:flex; align-items:center; gap:10px;
    padding:10px 14px; border-radius:10px;
    font-size:13px; font-weight:700; cursor:pointer;
    color:#8dbc94;
    transition: background .15s, color .15s, transform .18s;
  }
  .nav-item:hover { background:rgba(56,168,79,.1); color:#d6f5dc; transform:translateX(4px); }
  .nav-item.active {
    background: linear-gradient(135deg,#2d8a3e,#38a84f);
    color:#fff;
    box-shadow: 0 4px 16px rgba(56,168,79,.32);
    transform: translateX(0);
  }

  .trow { transition:background .13s; }
  .trow:hover { background:var(--green-50); }

  .badge-active    { background:#dcfce7; color:#15803d; border:1px solid #86efac; }
  .badge-open      { background:#fef9c3; color:#a16207; border:1px solid #fde047; }
  .badge-completed { background:#dbeafe; color:#1d4ed8; border:1px solid #93c5fd; }
  .badge-live      { background:#dcfce7; color:#15803d; border:1px solid #86efac; }
  .badge-upcoming  { background:#fef9c3; color:#a16207; border:1px solid #fde047; }
  .badge-planned   { background:#f3f4f6; color:#6b7280; border:1px solid #d1d5db; }

  .skill-tag {
    background:var(--green-50); color:var(--green-700);
    border:1px solid #c3e6c8; border-radius:6px;
    padding:1px 8px; font-size:10px; font-weight:700;
  }

  .pulse-dot {
    width:8px; height:8px; border-radius:50%;
    background:var(--green-400);
    animation: pulseDot 1.8s ease-in-out infinite;
    display:inline-block;
  }

  .bar-fill { height:100%; border-radius:4px; animation: growBar 1.1s cubic-bezier(.34,1.1,.64,1) both; }

  ::-webkit-scrollbar { width:5px; height:5px; }
  ::-webkit-scrollbar-track { background:transparent; }
  ::-webkit-scrollbar-thumb { background:var(--green-300); border-radius:3px; }
`;

/* ─── DATA ───────────────────────────────────────────────────────────── */
const STATS = [
  {
    label: "Total Farmers",
    formatted: "12,480",
    icon: "🌾",
    delta: +12,
    sub: "Registered on platform",
    color: "#256b30",
  },
  {
    label: "Total Workers",
    formatted: "38,940",
    icon: "👷",
    delta: +18,
    sub: "Active labor pool",
    color: "#d97706",
  },
  {
    label: "Active Jobs",
    formatted: "2,341",
    icon: "📋",
    delta: +7,
    sub: "Jobs live right now",
    color: "#2d8a3e",
  },
  {
    label: "Jobs Completed",
    formatted: "87,612",
    icon: "✅",
    delta: +24,
    sub: "All-time verified",
    color: "#1c5225",
  },
  {
    label: "Today's Posts",
    formatted: "314",
    icon: "📢",
    delta: +5,
    sub: "New listings today",
    color: "#256b30",
  },
  {
    label: "Pending Verifications",
    formatted: "128",
    icon: "🔍",
    delta: -3,
    sub: "Awaiting review",
    color: "#b45309",
  },
  {
    label: "Monthly Revenue",
    formatted: "₹1.84L",
    icon: "💰",
    delta: +31,
    sub: "Premium subscriptions",
    color: "#2d8a3e",
  },
  {
    label: "Avg Rating",
    formatted: "4.6 ★",
    icon: "⭐",
    delta: +2,
    sub: "From 12K+ reviews",
    color: "#d97706",
  },
];

const JOBS = [
  {
    id: "JC-8821",
    farmer: "Ramesh Patil",
    location: "Nashik, MH",
    type: "Harvesting",
    workers: 4,
    wage: "₹650/day",
    status: "active",
    time: "2h ago",
  },
  {
    id: "JC-8820",
    farmer: "Suresh Kulkarni",
    location: "Pune, MH",
    type: "Sowing",
    workers: 2,
    wage: "₹580/day",
    status: "open",
    time: "3h ago",
  },
  {
    id: "JC-8819",
    farmer: "Anil Sharma",
    location: "Ahmednagar, MH",
    type: "Irrigation",
    workers: 6,
    wage: "₹700/day",
    status: "completed",
    time: "5h ago",
  },
  {
    id: "JC-8818",
    farmer: "Priya Deshpande",
    location: "Kolhapur, MH",
    type: "Drone Spraying",
    workers: 1,
    wage: "₹1200/day",
    status: "active",
    time: "6h ago",
  },
  {
    id: "JC-8817",
    farmer: "Vijay Nair",
    location: "Satara, MH",
    type: "Polyhouse Work",
    workers: 3,
    wage: "₹750/day",
    status: "completed",
    time: "8h ago",
  },
];

const WORKERS = [
  {
    id: "W-1021",
    name: "Kisan Bhole",
    skills: ["Tractor Driving", "Harvesting"],
    rating: 4.9,
    jobs: 84,
    verified: true,
    region: "Nashik",
  },
  {
    id: "W-1034",
    name: "Meena Jadhav",
    skills: ["Polyhouse Expert", "Sowing"],
    rating: 4.8,
    jobs: 71,
    verified: true,
    region: "Pune",
  },
  {
    id: "W-1089",
    name: "Raju Wagh",
    skills: ["Drone Sprayer", "Irrigation"],
    rating: 4.7,
    jobs: 63,
    verified: true,
    region: "Kolhapur",
  },
  {
    id: "W-1102",
    name: "Sunita Pawar",
    skills: ["Harvesting", "Grading"],
    rating: 4.7,
    jobs: 58,
    verified: false,
    region: "Satara",
  },
];

const IVR = [
  {
    id: "IVR-441",
    phone: "+91 98765 XXXXX",
    action: "Job Posted",
    lang: "Marathi",
    dur: "1m 24s",
    time: "10:32 AM",
  },
  {
    id: "IVR-440",
    phone: "+91 97654 XXXXX",
    action: "Job Status Check",
    lang: "Hindi",
    dur: "0m 47s",
    time: "10:28 AM",
  },
  {
    id: "IVR-439",
    phone: "+91 94321 XXXXX",
    action: "Profile Created",
    lang: "Marathi",
    dur: "2m 05s",
    time: "10:14 AM",
  },
  {
    id: "IVR-438",
    phone: "+91 99876 XXXXX",
    action: "Worker Search",
    lang: "Hindi",
    dur: "1m 12s",
    time: "09:57 AM",
  },
];

const DISTRICTS = [
  {
    name: "Nashik",
    farmers: 3201,
    workers: 9840,
    jobs: 612,
    revenue: 48200,
    pct: 100,
  },
  {
    name: "Pune",
    farmers: 2914,
    workers: 8712,
    jobs: 548,
    revenue: 42100,
    pct: 89,
  },
  {
    name: "Ahmednagar",
    farmers: 2104,
    workers: 6320,
    jobs: 387,
    revenue: 31400,
    pct: 63,
  },
  {
    name: "Kolhapur",
    farmers: 1840,
    workers: 5810,
    jobs: 341,
    revenue: 28700,
    pct: 55,
  },
  {
    name: "Satara",
    farmers: 1410,
    workers: 4520,
    jobs: 289,
    revenue: 22100,
    pct: 47,
  },
  {
    name: "Solapur",
    farmers: 1011,
    workers: 3738,
    jobs: 164,
    revenue: 11820,
    pct: 26,
  },
];

const ROADMAP = [
  {
    phase: "Phase 1",
    title: "Pilot Launch",
    status: "live",
    items: ["Nashik Pilot", "Agri-Link Mitras", "IVR System", "Basic Matching"],
  },
  {
    phase: "Phase 2",
    title: "Scale & Fintech",
    status: "upcoming",
    items: [
      "AI Labor Prediction",
      "Micro-loans Integration",
      "Multi-district Rollout",
      "Skill India Tie-up",
    ],
  },
  {
    phase: "Phase 3",
    title: "Marketplace",
    status: "planned",
    items: [
      "Equipment Rental",
      "Agri-Input Marketplace",
      "Govt Scheme Integration",
      "Pan-India Expansion",
    ],
  },
];

const TECH = [
  {
    comp: "Hosting",
    tech: "AWS EC2 / DigitalOcean",
    note: "Full ownership, cost-effective",
    icon: "☁️",
  },
  {
    comp: "Containers",
    tech: "Docker & Docker Compose",
    note: "Dev/prod parity, future microservices",
    icon: "🐳",
  },
  {
    comp: "Backend",
    tech: "Node.js + NestJS",
    note: "TypeScript, modular, scalable",
    icon: "⚙️",
  },
  {
    comp: "Database",
    tech: "PostgreSQL + PostGIS",
    note: "Geo-spatial queries, open-source",
    icon: "🗄️",
  },
  {
    comp: "Frontend",
    tech: "React PWA",
    note: "App-like, offline-capable",
    icon: "⚛️",
  },
  {
    comp: "IVR / SMS",
    tech: "Exotel / WebRTC",
    note: "Voice in local languages",
    icon: "📞",
  },
];

const TEAM = [
  {
    name: "Zaid Aslam Dhanse",
    role: "Project Leader / PM",
    resp: "Vision, coordination, task prioritization, presentation",
    emoji: "🎯",
    color: "#256b30",
  },
  {
    name: "Pratik Ravindra Jojode",
    role: "Backend Lead Developer",
    resp: "Server architecture, database design, API (Node.js/NestJS)",
    emoji: "⚙️",
    color: "#d97706",
  },
  {
    name: "Aman Ashok Yadav",
    role: "Frontend Lead Developer",
    resp: "PWA development, UI/UX design (React)",
    emoji: "🎨",
    color: "#2d8a3e",
  },
  {
    name: "Trunal Sandeep Dhopte",
    role: "Business & Data Analyst",
    resp: "Go-to-market strategy, user research, partnerships",
    emoji: "📊",
    color: "#1c5225",
  },
  {
    name: "Sarthak Maurya",
    role: "Impact & Market Analyst",
    resp: "Market sizing, opportunity analysis, competitive landscape",
    emoji: "📈",
    color: "#b45309",
  },
  {
    name: "Gauri Garate",
    role: "Strategy & Communications",
    resp: "Narrative integration, storyboarding, critical review",
    emoji: "✍️",
    color: "#7c4a1e",
  },
];

/* ─── HELPERS ────────────────────────────────────────────────────────── */
const S = (style) => style; // inline style helper

function Badge({ status }) {
  return (
    <span
      className={`badge-${status}`}
      style={{
        padding: "2px 10px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: ".04em",
        textTransform: "uppercase",
      }}
    >
      {status}
    </span>
  );
}

function Bar({ pct, color = "#38a84f", delay = 0 }) {
  return (
    <div
      style={{
        flex: 1,
        height: 7,
        background: "#e2f0e4",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <div
        className="bar-fill"
        style={{
          "--bw": `${pct}%`,
          width: `${pct}%`,
          background: color,
          animationDelay: `${delay}s`,
        }}
      />
    </div>
  );
}

function StatCard({ s, i }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`card anim-fade-up d${i + 1}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "20px 22px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -24,
          right: -24,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: s.color,
          opacity: hov ? 0.08 : 0.04,
          transition: "opacity .3s, transform .3s",
          transform: hov ? "scale(1.5)" : "scale(1)",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".08em",
            color: "var(--text-muted)",
          }}
        >
          {s.label}
        </span>
        <span style={{ fontSize: 20 }}>{s.icon}</span>
      </div>
      <div
        className="anim-pop"
        style={{
          animationDelay: `${(i + 1) * 0.06}s`,
          fontSize: 26,
          fontWeight: 900,
          fontFamily: "'Playfair Display',serif",
          color: s.color,
          lineHeight: 1,
        }}
      >
        {s.formatted}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
          {s.sub}
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            padding: "2px 8px",
            borderRadius: 20,
            background: s.delta > 0 ? "#dcfce7" : "#fee2e2",
            color: s.delta > 0 ? "#15803d" : "#dc2626",
          }}
        >
          {s.delta > 0 ? "↑" : "↓"} {Math.abs(s.delta)}%
        </span>
      </div>
    </div>
  );
}

/* ─── TAB: OVERVIEW ──────────────────────────────────────────────────── */
function OverviewTab() {
  const [k, setK] = useState(0);
  useEffect(() => {
    setK((v) => v + 1);
  }, []);
  return (
    <div key={k} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
        }}
      >
        {STATS.map((s, i) => (
          <StatCard key={s.label} s={s} i={i} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {/* Job Feed */}
        <div className="card anim-fade-up d3" style={{ overflow: "hidden" }}>
          <div
            style={{
              padding: "15px 20px",
              borderBottom: "1.5px solid var(--card-border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: 800, fontSize: 14 }}>Live Job Feed</span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12,
                color: "var(--green-600)",
                fontWeight: 700,
              }}
            >
              <div className="pulse-dot" /> LIVE
            </span>
          </div>
          {JOBS.map((job, i) => (
            <div
              key={job.id}
              className={`trow anim-slide-l d${i + 1}`}
              style={{
                padding: "12px 20px",
                borderBottom: "1px solid var(--card-border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 4,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 800, fontSize: 13 }}>
                    {job.farmer}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {job.id}
                  </span>
                </div>
                <Badge status={job.status} />
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  fontSize: 11,
                  color: "var(--text-muted)",
                  flexWrap: "wrap",
                }}
              >
                <span>📍 {job.location}</span>
                <span>🔧 {job.type}</span>
                <span>👥 {job.workers}</span>
                <span style={{ color: "var(--green-600)", fontWeight: 800 }}>
                  {job.wage}
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    fontStyle: "italic",
                    color: "#c4aa80",
                  }}
                >
                  {job.time}
                </span>
              </div>
            </div>
          ))}
        </div>
        {/* Top Workers */}
        <div className="card anim-fade-up d4" style={{ overflow: "hidden" }}>
          <div
            style={{
              padding: "15px 20px",
              borderBottom: "1.5px solid var(--card-border)",
            }}
          >
            <span style={{ fontWeight: 800, fontSize: 14 }}>
              Top Rated Workers
            </span>
          </div>
          {WORKERS.map((w, i) => (
            <div
              key={w.id}
              className={`trow anim-slide-l d${i + 2}`}
              style={{
                padding: "14px 20px",
                borderBottom: "1px solid var(--card-border)",
                display: "flex",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "var(--green-100)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  color: "var(--green-700)",
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontWeight: 800, fontSize: 13 }}>
                    {w.name}
                  </span>
                  {w.verified && (
                    <span
                      style={{
                        fontSize: 10,
                        background: "#dbeafe",
                        color: "#1d4ed8",
                        border: "1px solid #93c5fd",
                        borderRadius: 5,
                        padding: "0 6px",
                        fontWeight: 800,
                      }}
                    >
                      ✓ VERIFIED
                    </span>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    marginTop: 5,
                    flexWrap: "wrap",
                  }}
                >
                  {w.skills.map((s) => (
                    <span key={s} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{ color: "#d97706", fontWeight: 900, fontSize: 14 }}
                >
                  ★ {w.rating}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: 11 }}>
                  {w.jobs} jobs
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* IVR Log */}
      <div className="card anim-fade-up d5" style={{ overflow: "hidden" }}>
        <div
          style={{
            padding: "15px 20px",
            borderBottom: "1.5px solid var(--card-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 14 }}>
            IVR System Activity
          </span>
          <span
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              fontWeight: 600,
            }}
          >
            Voice Gateway — Exotel
          </span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
          >
            <thead>
              <tr style={{ borderBottom: "1.5px solid var(--card-border)" }}>
                {[
                  "Call ID",
                  "Phone",
                  "Action",
                  "Language",
                  "Duration",
                  "Time",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 20px",
                      textAlign: "left",
                      fontSize: 11,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: ".06em",
                      color: "var(--text-muted)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {IVR.map((log, i) => (
                <tr
                  key={log.id}
                  className={`trow anim-fade-in d${i + 1}`}
                  style={{ borderBottom: "1px solid var(--card-border)" }}
                >
                  <td
                    style={{
                      padding: "12px 20px",
                      color: "var(--green-700)",
                      fontWeight: 800,
                      fontSize: 12,
                    }}
                  >
                    {log.id}
                  </td>
                  <td
                    style={{
                      padding: "12px 20px",
                      color: "var(--text-muted)",
                      fontSize: 12,
                    }}
                  >
                    {log.phone}
                  </td>
                  <td style={{ padding: "12px 20px", fontWeight: 700 }}>
                    {log.action}
                  </td>
                  <td style={{ padding: "12px 20px" }}>
                    <span
                      style={{
                        background: "var(--green-50)",
                        color: "var(--green-700)",
                        border: "1px solid #c3e6c8",
                        borderRadius: 6,
                        padding: "2px 9px",
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {log.lang}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "12px 20px",
                      color: "var(--text-muted)",
                      fontSize: 12,
                    }}
                  >
                    {log.dur}
                  </td>
                  <td
                    style={{
                      padding: "12px 20px",
                      color: "#c4aa80",
                      fontSize: 12,
                      fontStyle: "italic",
                    }}
                  >
                    {log.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── TAB: DISTRICTS ─────────────────────────────────────────────────── */
function DistrictsTab() {
  const [k, setK] = useState(0);
  useEffect(() => {
    setK((v) => v + 1);
  }, []);
  return (
    <div key={k} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="card anim-fade-up d1" style={{ overflow: "hidden" }}>
        <div
          style={{
            padding: "16px 22px",
            borderBottom: "1.5px solid var(--card-border)",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 15 }}>
            District Performance — Maharashtra Pilot
          </div>
          <div
            style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}
          >
            Geo-location matching active · Nashik flagship
          </div>
        </div>
        {DISTRICTS.map((d, i) => (
          <div
            key={d.name}
            className={`trow anim-fade-up d${i + 1}`}
            style={{
              padding: "14px 22px",
              borderBottom: "1px solid var(--card-border)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  width: 20,
                  color: "var(--text-muted)",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {i + 1}
              </span>
              <span
                style={{
                  width: 120,
                  fontWeight: 800,
                  fontSize: 13,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {d.name}
                {i === 0 && (
                  <span
                    style={{
                      fontSize: 9,
                      background: "var(--green-600)",
                      color: "#fff",
                      borderRadius: 4,
                      padding: "1px 5px",
                      fontWeight: 800,
                    }}
                  >
                    FLAGSHIP
                  </span>
                )}
              </span>
              <Bar
                pct={d.pct}
                color={i === 0 ? "#256b30" : "#38a84f"}
                delay={0.1 * i}
              />
              <span
                style={{
                  width: 40,
                  textAlign: "right",
                  fontWeight: 900,
                  fontSize: 13,
                  color: "var(--green-600)",
                }}
              >
                {d.jobs}
              </span>
              <span
                style={{
                  width: 72,
                  textAlign: "right",
                  fontWeight: 700,
                  fontSize: 12,
                  color: "#d97706",
                }}
              >
                ₹{(d.revenue / 1000).toFixed(1)}K
              </span>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 16,
        }}
      >
        {DISTRICTS.map((d, i) => (
          <div
            key={d.name}
            className={`card anim-fade-up d${i + 1}`}
            style={{ padding: "20px 22px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 14,
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: "'Playfair Display',serif",
                  }}
                >
                  {d.name}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                  Maharashtra
                </div>
              </div>
              {i === 0 && (
                <span
                  style={{
                    fontSize: 10,
                    background: "var(--green-600)",
                    color: "#fff",
                    borderRadius: 6,
                    padding: "3px 8px",
                    fontWeight: 800,
                  }}
                >
                  FLAGSHIP
                </span>
              )}
            </div>
            {[
              { l: "🌾 Farmers", v: d.farmers, c: "#256b30" },
              { l: "👷 Workers", v: d.workers, c: "#d97706" },
              { l: "📋 Jobs", v: d.jobs, c: "#2d8a3e" },
            ].map((x) => (
              <div
                key={x.l}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {x.l}
                </span>
                <span style={{ fontWeight: 900, fontSize: 14, color: x.c }}>
                  {x.v.toLocaleString()}
                </span>
              </div>
            ))}
            <div
              style={{
                borderTop: "1.5px solid var(--card-border)",
                paddingTop: 10,
                marginTop: 4,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Revenue
              </span>
              <span style={{ fontWeight: 900, color: "#d97706" }}>
                ₹{d.revenue.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── TAB: IMPACT ────────────────────────────────────────────────────── */
function ImpactTab() {
  const [k, setK] = useState(0);
  useEffect(() => {
    setK((v) => v + 1);
  }, []);
  const impacts = [
    {
      group: "For Workers",
      color: "#256b30",
      icon: "👷",
      items: [
        "Elimination of middlemen (20–40% wage extraction)",
        "Formal skill recognition via verified digital badges",
        "Verifiable work history enabling micro-loans & insurance",
        "Access to government social security schemes",
      ],
    },
    {
      group: "For Farmers",
      color: "#d97706",
      icon: "🌾",
      items: [
        "Faster access to skilled labor during crop cycles",
        "Reduced crop wastage and post-harvest losses",
        "Transparent rating system builds reliable trust",
        "Digital job cards eliminate wage disputes",
      ],
    },
    {
      group: "Rural Economy",
      color: "#7c4a1e",
      icon: "🏘️",
      items: [
        "Reduced distress migration from villages",
        "Formalization of informal agri-labor market",
        "Increased velocity of money within communities",
        "Digital empowerment for 50 Cr rural Indians",
      ],
    },
  ];
  return (
    <div key={k} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 18,
        }}
      >
        {impacts.map((sec, i) => (
          <div
            key={sec.group}
            className={`card anim-fade-up d${i + 1}`}
            style={{ padding: "22px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: sec.color + "15",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                }}
              >
                {sec.icon}
              </div>
              <span style={{ fontWeight: 900, fontSize: 15 }}>{sec.group}</span>
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {sec.items.map((item, j) => (
                <li
                  key={item}
                  className={`anim-slide-l d${j + 1}`}
                  style={{
                    display: "flex",
                    gap: 8,
                    fontSize: 12,
                    color: "var(--text-secondary)",
                    lineHeight: 1.55,
                  }}
                >
                  <span
                    style={{ color: sec.color, flexShrink: 0, marginTop: 2 }}
                  >
                    ▸
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="card anim-fade-up d4" style={{ padding: "22px" }}>
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 18 }}>
          Market Context & Opportunity
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 14,
          }}
        >
          {[
            {
              l: "Agri Workforce",
              v: "45–50%",
              s: "India's working population",
              c: "#256b30",
            },
            {
              l: "Middlemen Cut",
              v: "20–40%",
              s: "Extracted from wages",
              c: "#dc2626",
            },
            {
              l: "Target Region",
              v: "Nashik",
              s: "Flagship pilot district",
              c: "#d97706",
            },
            {
              l: "Onboarding",
              v: "Missed Call",
              s: "Zero-friction signup",
              c: "#2d8a3e",
            },
          ].map((x, i) => (
            <div
              key={x.l}
              className={`anim-pop d${i + 1}`}
              style={{
                background: "var(--page-bg)",
                border: "1.5px solid var(--card-border)",
                borderRadius: 12,
                padding: 16,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: x.c,
                  fontFamily: "'Playfair Display',serif",
                  marginBottom: 4,
                }}
              >
                {x.v}
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, marginBottom: 3 }}>
                {x.l}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {x.s}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card anim-fade-up d5" style={{ padding: "22px" }}>
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 18 }}>
          Monetization — Freemium Model
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 14,
          }}
        >
          {[
            {
              tier: "Free",
              price: "₹0",
              color: "#256b30",
              features: [
                "Profile creation",
                "Job search & apply (workers)",
                "Limited job posts (farmers)",
                "Basic IVR access",
              ],
            },
            {
              tier: "Premium",
              price: "₹99/month",
              color: "#d97706",
              features: [
                "Unlimited job posts",
                "High-rated verified workers",
                "Digital contracts & payments",
                "Priority support",
              ],
            },
            {
              tier: "Future",
              price: "Data + Commission",
              color: "#7c4a1e",
              features: [
                "Anonymized market insights",
                "Equipment rental commission",
                "Agri-input marketplace",
                "Govt. scheme integration",
              ],
            },
          ].map((t, i) => (
            <div
              key={t.tier}
              className={`anim-fade-up d${i + 1}`}
              style={{
                background: t.color + "0a",
                border: `1.5px solid ${t.color}30`,
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontWeight: 900, fontSize: 15 }}>{t.tier}</span>
                <span style={{ fontWeight: 800, fontSize: 12, color: t.color }}>
                  {t.price}
                </span>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {t.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      display: "flex",
                      gap: 7,
                      fontSize: 12,
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span style={{ color: t.color, fontWeight: 900 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── TAB: ROADMAP ───────────────────────────────────────────────────── */
function RoadmapTab() {
  const [k, setK] = useState(0);
  useEffect(() => {
    setK((v) => v + 1);
  }, []);
  return (
    <div key={k} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 18,
        }}
      >
        {ROADMAP.map((phase, i) => (
          <div
            key={phase.phase}
            className={`card anim-fade-up d${i + 1}`}
            style={{
              padding: "24px",
              borderTop: `4px solid ${phase.status === "live" ? "#256b30" : phase.status === "upcoming" ? "#d97706" : "#9ca3af"}`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: ".1em",
                  color: "var(--text-muted)",
                }}
              >
                {phase.phase}
              </span>
              <Badge status={phase.status} />
            </div>
            <div
              style={{
                fontWeight: 900,
                fontSize: 18,
                marginBottom: 18,
                fontFamily: "'Playfair Display',serif",
              }}
            >
              {phase.title}
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {phase.items.map((item, j) => (
                <li
                  key={item}
                  className={`anim-slide-l d${j + 1}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    color: "var(--text-secondary)",
                  }}
                >
                  <span
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      fontWeight: 900,
                      background:
                        phase.status === "live"
                          ? "#dcfce7"
                          : phase.status === "upcoming"
                            ? "#fef9c3"
                            : "#f3f4f6",
                      color:
                        phase.status === "live"
                          ? "#15803d"
                          : phase.status === "upcoming"
                            ? "#a16207"
                            : "#6b7280",
                    }}
                  >
                    {phase.status === "live"
                      ? "✓"
                      : phase.status === "upcoming"
                        ? "◎"
                        : "○"}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="card anim-fade-up d4" style={{ overflow: "hidden" }}>
        <div
          style={{
            padding: "16px 22px",
            borderBottom: "1.5px solid var(--card-border)",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 14 }}>Technology Stack</div>
          <div
            style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}
          >
            Scalable · Self-Hosted · Monolith-First Architecture
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
          {TECH.map((item, i) => (
            <div
              key={item.comp}
              className={`trow anim-fade-up d${i + 1}`}
              style={{
                padding: "20px 22px",
                borderRight:
                  i % 3 !== 2 ? "1.5px solid var(--card-border)" : "none",
                borderBottom: i < 3 ? "1.5px solid var(--card-border)" : "none",
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: ".07em",
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {item.comp}
              </div>
              <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 4 }}>
                {item.tech}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── TAB: TEAM ──────────────────────────────────────────────────────── */
function TeamTab() {
  const [k, setK] = useState(0);
  useEffect(() => {
    setK((v) => v + 1);
  }, []);
  return (
    <div key={k} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        className="card anim-fade-up d1"
        style={{
          padding: "22px 26px",
          background: "linear-gradient(135deg,#f4f9f0,#edf7f0)",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div className="leaf-float" style={{ fontSize: 44 }}>
          🌿
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 800,
              fontSize: 24,
            }}
          >
            Team Green Pixel
          </div>
          <div
            style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 3 }}
          >
            Smart India Hackathon 2025 · September 16, 2025
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div
            style={{
              background: "var(--green-600)",
              color: "#fff",
              padding: "5px 16px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 800,
              display: "inline-block",
            }}
          >
            SIH 2025
          </div>
          <div
            style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 5 }}
          >
            6 Members · Agri-Link
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {TEAM.map((m, i) => (
          <div
            key={m.name}
            className={`card anim-fade-up d${i + 1}`}
            style={{
              padding: "18px 20px",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: m.color + "18",
                border: `2px solid ${m.color}35`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                flexShrink: 0,
              }}
            >
              {m.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 900, fontSize: 14 }}>{m.name}</div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: m.color,
                  marginTop: 2,
                }}
              >
                {m.role}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 6,
                  lineHeight: 1.55,
                }}
              >
                {m.resp}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────────── */
export default function App() {
  const [tab, setTab] = useState("overview");
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const nav = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "districts", icon: "🗺️", label: "Districts" },
    { id: "impact", icon: "🌱", label: "Impact & Strategy" },
    { id: "roadmap", icon: "🚀", label: "Roadmap & Stack" },
    { id: "team", icon: "👥", label: "Team" },
  ];

  const tabs = {
    overview: <OverviewTab />,
    districts: <DistrictsTab />,
    impact: <ImpactTab />,
    roadmap: <RoadmapTab />,
    team: <TeamTab />,
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "var(--page-bg)",
          display: "flex",
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            width: 232,
            flexShrink: 0,
            background: "var(--sidebar-bg)",
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            position: "sticky",
            top: 0,
            boxShadow: "4px 0 28px rgba(0,0,0,.22)",
          }}
        >
          <div
            style={{
              padding: "22px 20px 16px",
              borderBottom: "1px solid rgba(255,255,255,.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: "linear-gradient(135deg,#38a84f,#256b30)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  boxShadow: "0 4px 14px rgba(56,168,79,.38)",
                }}
              >
                🌾
              </div>
              <div>
                <div
                  style={{
                    color: "#fff",
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: "'Playfair Display',serif",
                  }}
                >
                  Agri-Link
                </div>
                <div
                  style={{
                    color: "#5ec974",
                    fontSize: 10,
                    marginTop: 1,
                    fontWeight: 700,
                    letterSpacing: ".06em",
                  }}
                >
                  OPERATOR CONSOLE
                </div>
              </div>
            </div>
          </div>
          <nav
            style={{
              flex: 1,
              padding: "16px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              overflowY: "auto",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: "#3a6640",
                textTransform: "uppercase",
                letterSpacing: ".1em",
                padding: "0 4px",
                marginBottom: 8,
              }}
            >
              Main Menu
            </div>
            {nav.map((item) => (
              <div
                key={item.id}
                className={`nav-item${tab === item.id ? " active" : ""}`}
                onClick={() => setTab(item.id)}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
              </div>
            ))}
          </nav>
          <div
            style={{
              padding: "14px 16px",
              borderTop: "1px solid rgba(255,255,255,.07)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: "#3d6642",
                marginBottom: 3,
                fontWeight: 600,
              }}
            >
              Smart India Hackathon 2025
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#2e5030",
                marginBottom: 10,
                fontWeight: 600,
              }}
            >
              Team Green Pixel
            </div>
            <div
              style={{
                background: "rgba(56,168,79,.12)",
                border: "1px solid rgba(56,168,79,.22)",
                borderRadius: 9,
                padding: "7px 10px",
                color: "#5ec974",
                fontSize: 12,
                fontWeight: 800,
                textAlign: "center",
                letterSpacing: ".04em",
              }}
            >
              {time.toLocaleTimeString()}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 10,
              background: "rgba(244,249,240,.93)",
              backdropFilter: "blur(14px)",
              borderBottom: "1.5px solid var(--card-border)",
              padding: "14px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontWeight: 800,
                  fontSize: 21,
                  color: "var(--text-primary)",
                }}
              >
                {nav.find((n) => n.id === tab)?.label}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 1,
                }}
              >
                India's LinkedIn for Farmers · Maharashtra Pilot Active
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "7px 15px",
                  background: "#dcfce7",
                  border: "1.5px solid #86efac",
                  borderRadius: 10,
                  fontSize: 12,
                  color: "#15803d",
                  fontWeight: 800,
                }}
              >
                <div
                  className="pulse-dot"
                  style={{ width: 7, height: 7, background: "#22c55e" }}
                />{" "}
                System Healthy
              </div>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "var(--green-100)",
                  border: "1.5px solid var(--card-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                👤
              </div>
            </div>
          </header>
          <main style={{ padding: "26px 28px", flex: 1 }}>{tabs[tab]}</main>
        </div>
      </div>
    </>
  );
}
