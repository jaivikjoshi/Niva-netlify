import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function Icon({ type, className = "h-5 w-5" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  const icons = {
    home: (
      <svg {...common}>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
    mic: (
      <svg {...common}>
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0" />
        <path d="M12 17v5" />
        <path d="M8 22h8" />
      </svg>
    ),
    file: (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),
    alert: (
      <svg {...common}>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    ),
    heart: (
      <svg {...common}>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
    users: (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    export: (
      <svg {...common}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="M7 10l5 5 5-5" />
        <path d="M12 15V3" />
      </svg>
    ),
    settings: (
      <svg {...common}>
        <path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5z" />
        <path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1 1.62V21a2 2 0 1 1-4 0v-.09a1.8 1.8 0 0 0-1-1.62 1.8 1.8 0 0 0-2 .36l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.8 1.8 0 0 0 .36-2 1.8 1.8 0 0 0-1.62-1H3a2 2 0 1 1 0-4h.09a1.8 1.8 0 0 0 1.62-1 1.8 1.8 0 0 0-.36-2l-.06-.06A2 2 0 1 1 7.12 3.9l.06.06a1.8 1.8 0 0 0 2 .36A1.8 1.8 0 0 0 10.2 2.7V2a2 2 0 1 1 4 0v.09a1.8 1.8 0 0 0 1 1.62 1.8 1.8 0 0 0 2-.36l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.8 1.8 0 0 0-.36 2 1.8 1.8 0 0 0 1.62 1H21a2 2 0 1 1 0 4h-.09a1.8 1.8 0 0 0-1.51 1.1z" />
      </svg>
    ),
    search: (
      <svg {...common}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
    ),
    help: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 4" />
        <path d="M12 17h.01" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    cloud: (
      <svg {...common}>
        <path d="M20 16.5A4.5 4.5 0 0 0 18.2 8a6 6 0 0 0-11.4 2A4 4 0 0 0 8 18h11" />
        <path d="M12 13v8" />
        <path d="m8 17 4-4 4 4" />
      </svg>
    ),
    clock: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    sparkles: (
      <svg {...common}>
        <path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3z" />
        <path d="M19 3v4" />
        <path d="M21 5h-4" />
      </svg>
    ),
    arrow: (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    ),
    pause: (
      <svg {...common}>
        <path d="M10 5v14" />
        <path d="M14 5v14" />
      </svg>
    ),
    dots: (
      <svg {...common}>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </svg>
    ),
    plus: (
      <svg {...common}>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
    ),
  };

  return icons[type] || icons.file;
}

const purple = "#6F3FF5";
const deepPurple = "#5A25E8";
const lavender = "#F3EEFF";

const navItems = [
  { label: "Overview", icon: "home", active: true },
  { label: "Capture", icon: "mic" },
  { label: "Visit Notes", icon: "file" },
  { label: "Incident Logs", icon: "alert" },
  { label: "Care Updates", icon: "heart" },
  { label: "Team Oversight", icon: "users" },
  { label: "EHR Exports", icon: "export" },
  { label: "Settings", icon: "settings" },
];

const kpis = [
  { label: "Captured Today", value: "12", detail: "+3 from yesterday", icon: "mic", tone: "purple" },
  { label: "Needs Review", value: "5", detail: "2 high priority", icon: "clock", tone: "amber" },
  { label: "Export Ready", value: "8", detail: "Ready to send", icon: "cloud", tone: "green" },
  { label: "Active Clients", value: "24", detail: "Across 3 locations", icon: "users", tone: "purple" },
];

const noteTabs = ["Progress Note", "Care Update", "Incident Report"];

const supervisorReview = [
  { name: "Mrs. Thompson", type: "Incident Report", level: "High", time: "10m ago", dot: "bg-red-500", initials: "MT" },
  { name: "Mr. Williams", type: "Care Update", level: "Medium", time: "25m ago", dot: "bg-orange-400", initials: "MW" },
  { name: "Mrs. Patel", type: "Progress Note", level: "Low", time: "45m ago", dot: "bg-green-500", initials: "MP" },
];

function DottedCard({ children, className = "" }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(111,63,245,0.16) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      }}
    >
      {children}
    </div>
  );
}

function StatusPill({ children, tone = "purple" }) {
  const styles = {
    purple: "border-[#D9CCFF] bg-[#F3EEFF] text-[#6F3FF5]",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-orange-200 bg-orange-50 text-orange-700",
    red: "border-red-200 bg-red-50 text-red-700",
    gray: "border-slate-200 bg-slate-50 text-slate-600",
  };

  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${styles[tone]}`}>{children}</span>;
}

function Logo() {
  return (
    <div className="flex items-center gap-1 text-[34px] font-black tracking-[-0.08em] text-[#6F3FF5]">
      <span>NI</span>
      <span className="mx-0.5 flex h-9 items-center gap-0.5">
        <span className="h-5 w-1.5 rounded-full bg-[#6F3FF5]" />
        <span className="h-9 w-1.5 rounded-full bg-[#6F3FF5]" />
        <span className="h-6 w-1.5 rounded-full bg-[#6F3FF5]" />
      </span>
      <span>VA</span>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-[292px] shrink-0 border-r border-[#ECEAF3] bg-white xl:block">
      <div className="flex h-full flex-col p-4">
        <div className="flex items-center justify-between px-2 py-4">
          <Logo />
          <button className="rounded-full p-2 text-slate-500 hover:bg-slate-50">
            <Icon type="arrow" className="h-4 w-4 rotate-180" />
          </button>
        </div>

        <nav className="mt-5 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left text-[15px] transition ${
                item.active
                  ? "border border-[#E3D9FF] bg-[#F3EEFF] text-[#6F3FF5] shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#6F3FF5]"
              }`}
            >
              <Icon type={item.icon} className="h-5 w-5" />
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EEFF] text-sm font-bold text-[#6F3FF5]">SM</div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Sarah Mitchell</p>
                <p className="text-xs text-slate-500">Caregiver</p>
              </div>
            </div>
            <Icon type="arrow" className="h-4 w-4 rotate-90 text-slate-400" />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Connected</p>
                <p className="text-xs text-slate-500">All systems operational</p>
              </div>
            </div>
            <Icon type="arrow" className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>
    </aside>
  );
}

function KpiCard({ item }) {
  const toneStyles = {
    purple: "bg-[#F3EEFF] text-[#6F3FF5]",
    amber: "bg-orange-50 text-orange-500",
    green: "bg-emerald-50 text-emerald-600",
  };

  return (
    <Card className="overflow-hidden rounded-2xl border-[#ECEAF3] bg-white shadow-[0_10px_30px_rgba(29,25,50,0.04)]">
      <CardContent className="relative p-5">
        <DottedCard className="absolute inset-y-0 right-0 w-28 opacity-80" />
        <div className="relative flex items-center gap-4">
          <div className={`flex h-14 w-14 items-center justify-center rounded-full ${toneStyles[item.tone]}`}>
            <Icon type={item.icon} className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">{item.label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-slate-950">{item.value}</p>
            <p className={`mt-1 text-xs font-semibold ${item.tone === "amber" ? "text-orange-500" : item.tone === "green" ? "text-emerald-600" : "text-emerald-600"}`}>
              {item.detail}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Waveform() {
  const bars = [10, 16, 8, 22, 14, 20, 12, 26, 18, 30, 15, 24, 11, 21, 17, 27, 13, 19, 25, 14, 30, 12, 20, 16, 23, 11, 26, 18, 13, 28, 16, 22, 10, 18, 25, 14, 21, 12, 29, 16, 20, 12, 26, 18, 14, 22, 10, 24, 16, 30, 18, 12, 22, 14, 26, 10];

  return (
    <div className="flex h-10 items-center gap-1">
      {bars.map((height, index) => (
        <span key={index} className="w-0.5 rounded-full bg-[#6F3FF5]" style={{ height }} />
      ))}
    </div>
  );
}

function FieldRow({ label, children, highlighted = false }) {
  return (
    <div className="border-b border-slate-100 py-3 last:border-0">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
        <button className="text-[#6F3FF5]">
          <Icon type="plus" className="h-4 w-4" />
        </button>
      </div>
      <div className={`${highlighted ? "rounded-xl bg-[#F3EEFF] px-3 py-2 text-[#6F3FF5]" : "text-slate-700"} text-sm font-medium`}>{children}</div>
    </div>
  );
}

export default function NivaProductHifiConcept() {
  return (
    <main className="min-h-screen bg-[#FBFAFF] text-slate-950">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 overflow-hidden">
          <header className="border-b border-[#ECEAF3] bg-white px-5 py-5 lg:px-8">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Good morning, Sarah 👋</p>
                <h1 className="mt-1 text-3xl font-black tracking-[-0.04em] text-slate-950 md:text-4xl">Here’s your care overview</h1>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex h-12 min-w-[360px] items-center gap-3 rounded-2xl border border-[#ECEAF3] bg-white px-4 shadow-sm">
                  <Icon type="search" className="h-5 w-5 text-slate-400" />
                  <span className="text-sm text-slate-500">Search clients, visits, notes...</span>
                  <span className="ml-auto rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-400">⌘ K</span>
                </div>
                <button className="relative rounded-full p-3 text-slate-600 hover:bg-slate-50">
                  <Icon type="bell" />
                  <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#6F3FF5] text-[10px] font-bold text-white">3</span>
                </button>
                <button className="rounded-full p-3 text-slate-600 hover:bg-slate-50">
                  <Icon type="help" />
                </button>
                <Button className="h-12 rounded-2xl bg-[#6F3FF5] px-6 font-semibold text-white shadow-lg shadow-[#6F3FF5]/20 hover:bg-[#5A25E8]">
                  <Icon type="mic" className="mr-2 h-5 w-5" /> Start Capture
                </Button>
              </div>
            </div>
          </header>

          <div className="grid gap-6 p-5 lg:p-8 2xl:grid-cols-[1fr_330px]">
            <div className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {kpis.map((item) => (
                  <KpiCard key={item.label} item={item} />
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.08fr_0.72fr]">
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-6">
                  <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                    <CardContent className="p-5 md:p-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EEFF] text-lg font-bold text-[#6F3FF5]">MJ</div>
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <p className="text-sm font-bold text-slate-900">Current Visit</p>
                              <StatusPill tone="green">LIVE</StatusPill>
                            </div>
                            <h2 className="text-2xl font-black tracking-tight text-slate-950">Mrs. Jones</h2>
                            <p className="mt-1 text-sm text-slate-500">DOB: 1942-07-14 • Client ID: CJ-1021</p>
                            <p className="text-sm text-slate-500">Visit with Sarah Mitchell • May 13, 2025 • 9:41 AM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" className="rounded-xl border-[#C8B8FF] px-5 font-semibold text-[#6F3FF5] hover:bg-[#F3EEFF]">
                            View Visit Details <Icon type="arrow" className="ml-2 h-4 w-4 -rotate-45" />
                          </Button>
                          <Button variant="outline" className="h-11 w-11 rounded-xl border-slate-200 p-0">
                            <Icon type="dots" className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>

                      <div className="mt-6 rounded-3xl border border-[#ECEAF3] bg-white p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EEFF] text-[#6F3FF5]">
                              <Icon type="mic" className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-700">Voice capture in progress</p>
                              <Waveform />
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-slate-500">01:24</span>
                            <span className="flex items-center gap-2 text-sm font-medium text-slate-600"><span className="h-2 w-2 rounded-full bg-red-500" /> Recording</span>
                            <Button variant="outline" className="rounded-xl border-[#E1D7FF] bg-white px-4 text-[#6F3FF5] hover:bg-[#F3EEFF]">
                              <Icon type="pause" className="mr-2 h-4 w-4" /> Pause
                            </Button>
                          </div>
                        </div>
                        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
                          “Mrs. Jones reported feeling a little dizzy this morning when getting out of bed. I assisted her with morning hygiene... Her skin was warm and dry. No shortness of breath observed...”
                        </p>
                        <button className="mt-3 text-sm font-semibold text-[#6F3FF5]">View full transcript</button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                    <CardContent className="p-0">
                      <div className="flex flex-col gap-3 border-b border-[#ECEAF3] px-5 pt-5 md:flex-row md:items-center md:justify-between">
                        <div className="flex gap-8">
                          {noteTabs.map((tab, index) => (
                            <button key={tab} className={`border-b-2 pb-4 text-sm font-bold ${index === 0 ? "border-[#6F3FF5] text-[#6F3FF5]" : "border-transparent text-slate-500"}`}>
                              {tab}
                            </button>
                          ))}
                        </div>
                        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-500 md:mb-0">
                          <Icon type="sparkles" className="h-4 w-4 text-[#6F3FF5]" /> Auto-structured by AI
                          <StatusPill tone="green">95% confidence</StatusPill>
                        </div>
                      </div>

                      <div className="grid gap-0 md:grid-cols-2">
                        <div className="border-r border-[#ECEAF3] p-5">
                          <FieldRow label="Task Completed">Morning hygiene assistance</FieldRow>
                          <FieldRow label="Observations">Skin intact</FieldRow>
                          <FieldRow label="Observations" highlighted>Mild dizziness reported</FieldRow>
                          <FieldRow label="Safety">No fall observed</FieldRow>
                        </div>
                        <div className="p-5">
                          <FieldRow label="Vitals">Stable</FieldRow>
                          <FieldRow label="Follow-up">
                            <div className="rounded-xl border border-[#ECEAF3] bg-white p-3 leading-7">
                              <p>Monitor next visit</p>
                              <p>Encourage hydration and rest</p>
                            </div>
                          </FieldRow>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 border-t border-[#ECEAF3] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <Button variant="outline" className="rounded-xl border-[#E1D7FF] text-[#6F3FF5] hover:bg-[#F3EEFF]">
                          Add note
                        </Button>
                        <button className="text-sm font-semibold text-[#6F3FF5]">Regenerate sections</button>
                        <Button className="rounded-xl bg-[#6F3FF5] px-8 font-semibold text-white hover:bg-[#5A25E8]">
                          <Icon type="check" className="mr-2 h-4 w-4" /> Save Note
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.08 }}>
                  <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon type="sparkles" className="h-5 w-5 text-[#6F3FF5]" />
                          <h3 className="text-lg font-black text-slate-950">AI Incident Review</h3>
                        </div>
                        <StatusPill tone="purple">High priority</StatusPill>
                      </div>
                      <p className="mt-5 text-sm leading-7 text-slate-600">Niva detected a potential safety event.</p>

                      <div className="mt-6 space-y-4 text-sm">
                        <div className="flex justify-between"><span className="text-slate-500">Type</span><strong>Fall Risk</strong></div>
                        <div className="flex justify-between"><span className="text-slate-500">Fall</span><strong>No</strong></div>
                        <div className="flex justify-between"><span className="text-slate-500">Injury</span><strong>No</strong></div>
                        <div className="flex justify-between"><span className="text-slate-500">Severity</span><StatusPill tone="purple">Low</StatusPill></div>
                      </div>

                      <div className="mt-6 rounded-2xl border border-[#ECEAF3] bg-[#FBFAFF] p-5">
                        <div className="flex items-center gap-2">
                          <Icon type="shield" className="h-5 w-5 text-[#6F3FF5]" />
                          <p className="font-black text-slate-950">Risk Detection</p>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-slate-600">Possible fall risk due to reported dizziness when standing.</p>
                        <p className="mt-5 font-bold text-slate-950">Suggested Follow-up</p>
                        <div className="mt-3 space-y-3">
                          {["Monitor for recurring dizziness", "Review hydration and medication"].map((item) => (
                            <div key={item} className="flex items-center gap-3 text-sm text-slate-700">
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6F3FF5] text-white"><Icon type="check" className="h-4 w-4" /></span>
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="mt-6 h-12 w-full rounded-2xl bg-[#6F3FF5] font-semibold text-white shadow-lg shadow-[#6F3FF5]/20 hover:bg-[#5A25E8]">
                        <Icon type="check" className="mr-2 h-4 w-4" /> Approve & Attach
                      </Button>
                      <Button variant="outline" className="mt-3 h-12 w-full rounded-2xl border-[#ECEAF3] font-semibold text-slate-700 hover:bg-slate-50">
                        Request Changes
                      </Button>
                    </CardContent>
                  </Card>
                </motion.aside>
              </div>
            </div>

            <aside className="space-y-5">
              <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-950">Supervisor Review</h3>
                    <button className="text-sm font-bold text-[#6F3FF5]">View all</button>
                  </div>
                  <div className="mt-4 space-y-4">
                    {supervisorReview.map((item) => (
                      <div key={item.name} className="flex items-center gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EEFF] text-xs font-bold text-[#6F3FF5]">{item.initials}</div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900">{item.name}</p>
                          <p className="text-xs text-slate-500">{item.type} • {item.level}</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          {item.time}<span className={`h-2 w-2 rounded-full ${item.dot}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-950">Documentation Queue</h3>
                    <button className="text-sm font-bold text-[#6F3FF5]">View all</button>
                  </div>
                  <div className="mt-4 space-y-4">
                    {[
                      ["5", "Needs Review", "bg-red-50 text-red-500"],
                      ["8", "Ready to Export", "bg-emerald-50 text-emerald-600"],
                      ["3", "In Progress", "bg-[#F3EEFF] text-[#6F3FF5]"],
                    ].map(([num, label, cls]) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${cls}`}>{num}</span>
                        <span className="flex-1 text-sm font-medium text-slate-600">{label}</span>
                        <Icon type="arrow" className="h-4 w-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-950">EHR Exports</h3>
                    <button className="text-sm font-bold text-[#6F3FF5]">View all</button>
                  </div>
                  <div className="mt-4 space-y-4">
                    {[
                      ["AlayaCare", "4 ready", "bg-orange-500"],
                      ["GoldCare", "2 ready", "bg-amber-400"],
                      ["Procura", "2 ready", "bg-blue-600"],
                    ].map(([name, ready, color]) => (
                      <div key={name} className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${color}`}><Icon type="export" className="h-4 w-4" /></span>
                        <span className="flex-1 text-sm font-bold text-slate-900">{name}</span>
                        <span className="text-xs text-slate-500">{ready}</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Icon type="check" className="h-3.5 w-3.5" /></span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden rounded-3xl border-[#ECEAF3] bg-white shadow-[0_14px_40px_rgba(29,25,50,0.05)]">
                <CardContent className="relative p-5">
                  <DottedCard className="absolute inset-0 opacity-90" />
                  <div className="relative">
                    <h3 className="font-black text-slate-950">Invite your team</h3>
                    <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-600">Add caregivers and supervisors to collaborate in Niva.</p>
                    <Button className="mt-5 rounded-xl bg-[#6F3FF5] px-5 font-semibold text-white hover:bg-[#5A25E8]">Invite Team</Button>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
