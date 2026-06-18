import { type ReactNode, useState } from "react";
import { ArrowRight, BadgeCheck, BarChart3, CalendarDays, Check, ChevronRight, Clock3, DollarSign, FileText, LockKeyhole, MessageSquare, Play, Search, ShieldCheck, Sparkles, UploadCloud, Video, Zap } from "lucide-react";

const mentors = [
  { name: "Maya Chen", role: "Staff PM · Stripe", rate: "$92", tags: ["Fintech", "PM loops", "Referrals"], match: 96, slots: "4 today", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&h=240&fit=crop&auto=format" },
  { name: "Andre Wilson", role: "Senior SWE · Meta", rate: "$78", tags: ["Systems", "Resume", "FAANG"], match: 93, slots: "2 tomorrow", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop&auto=format" },
  { name: "Priya Raman", role: "Design Lead · Airbnb", rate: "$84", tags: ["Portfolio", "UX", "Hiring bar"], match: 91, slots: "6 this week", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&h=240&fit=crop&auto=format" },
];

const flow = ["Onboard", "Build profile", "Upload resume", "AI shortlist", "Book mentor", "Session", "Feedback", "Referral tracking"];
const chartData = [
  { m: "Jan", height: "h-[32%]" },
  { m: "Feb", height: "h-[45%]" },
  { m: "Mar", height: "h-[41%]" },
  { m: "Apr", height: "h-[62%]" },
  { m: "May", height: "h-[75%]" },
  { m: "Jun", height: "h-full" },
];

function Pill({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-border bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">{children}</span>;
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">{eyebrow}</div>
      <h2 className="font-['Fraunces'] text-4xl font-bold leading-[1.05] text-slate-950 md:text-6xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>
    </div>
  );
}

function App() {
  const [selectedSlot, setSelectedSlot] = useState("Tue 2:30");
  const [view, setView] = useState("Candidate");
  const slots = ["Mon 11:00", "Tue 2:30", "Wed 9:15", "Fri 4:00"];

  return (
    <main className="min-h-screen overflow-hidden bg-background font-['Inter'] text-foreground">
      <section className="relative border-b border-border bg-[radial-gradient(circle_at_15%_15%,rgba(16,185,129,.16),transparent_30%),linear-gradient(135deg,#fffdf6_0%,#eef7f2_52%,#0f172a_52%,#111827_100%)]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-2xl bg-slate-950 text-emerald-300"><Zap size={20} /></div><span className="font-['Fraunces'] text-2xl font-bold">ReferLoop</span></div>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex"><a>Marketplace</a><a>Trust</a><a>Flows</a><a>Analytics</a></div>
          <button className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-xl shadow-slate-900/20">Join beta</button>
        </nav>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.02fr_.98fr] md:px-8 md:pb-28 md:pt-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-white/75 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm backdrop-blur"><ShieldCheck size={16} /> Verified employees. Referral-ready candidates.</div>
            <h1 className="max-w-4xl font-['Fraunces'] text-6xl font-black leading-[.93] text-slate-950 md:text-8xl">The trusted referral-readiness market.</h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-700">ReferLoop pairs ambitious job seekers with verified employees at top tech companies for mentoring, scheduling, feedback, and transparent referral tracking in one premium marketplace.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><button className="group rounded-full bg-emerald-500 px-7 py-4 font-extrabold text-slate-950 shadow-2xl shadow-emerald-700/20">Find my mentor <ArrowRight className="ml-2 inline transition group-hover:translate-x-1" size={18} /></button><button className="rounded-full border border-slate-300 bg-white/70 px-7 py-4 font-extrabold text-slate-900 backdrop-blur">Explore employee earnings</button></div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4"><div><b className="text-3xl">18k+</b><p className="text-sm text-slate-600">verified sessions</p></div><div><b className="text-3xl">4.92</b><p className="text-sm text-slate-600">mentor rating</p></div><div><b className="text-3xl">37%</b><p className="text-sm text-slate-600">more callbacks</p></div></div>
          </div>
          <div className="relative md:pt-8">
            <div className="absolute -right-10 top-0 h-52 w-52 rounded-full bg-emerald-300/30 blur-3xl" />
            <div className="relative rounded-[2.25rem] border border-white/20 bg-slate-950 p-3 shadow-2xl shadow-slate-950/35">
              <div className="rounded-[1.65rem] bg-[#f8f4e8] p-4">
                <div className="mb-4 flex items-center justify-between"><Pill>AI match: 96%</Pill><Pill><LockKeyhole size={12} className="inline" /> verified</Pill></div>
                {mentors.map((m) => <div key={m.name} className="mb-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex gap-4"><img className="size-16 rounded-2xl object-cover" src={m.img} alt={`${m.name} profile`} /><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><div><h3 className="font-bold text-slate-950">{m.name}</h3><p className="text-sm text-slate-500">{m.role}</p></div><span className="font-mono text-sm font-bold text-emerald-700">{m.rate}</span></div><div className="mt-3 flex flex-wrap gap-2">{m.tags.map(t => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600" key={t}>{t}</span>)}</div></div></div></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <SectionTitle eyebrow="User flows + wireframes" title="From profile blank slate to referral signal." text="The experience is intentionally guided: each step removes uncertainty while showing candidates and employees exactly what happens next." />
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-border bg-card p-5 shadow-sm md:p-8">
          <div className="grid gap-3 md:grid-cols-8">{flow.map((f, i) => <div className="relative rounded-2xl border border-border bg-[#fbfaf4] p-4" key={f}><div className="mb-8 font-mono text-xs font-bold text-emerald-700">0{i + 1}</div><p className="font-bold text-slate-900">{f}</p>{i < flow.length - 1 && <ChevronRight className="absolute -right-5 top-1/2 z-10 hidden rounded-full bg-slate-950 p-1 text-white md:block" size={28} />}</div>)}</div>
          <div className="mt-6 grid gap-5 md:grid-cols-3"><div className="rounded-3xl border border-dashed border-slate-300 p-6"><UploadCloud className="mb-4 text-emerald-600" /><h3 className="font-bold">Resume upload wireframe</h3><p className="mt-2 text-sm text-slate-600">Drag PDF, parse skills, flag missing metrics, and create a mentor briefing card.</p></div><div className="rounded-3xl border border-dashed border-slate-300 p-6"><CalendarDays className="mb-4 text-emerald-600" /><h3 className="font-bold">Calendly-style booking</h3><p className="mt-2 text-sm text-slate-600">Timezone-aware availability, duration selector, prep checklist, and instant confirmation.</p></div><div className="rounded-3xl border border-dashed border-slate-300 p-6"><BadgeCheck className="mb-4 text-emerald-600" /><h3 className="font-bold">Verification gates</h3><p className="mt-2 text-sm text-slate-600">Work email, employment proof, review trails, and referral policy acknowledgements.</p></div></div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white md:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">High-fidelity marketplace</div>
          <h2 className="font-['Fraunces'] text-4xl font-bold leading-[1.05] text-white md:text-6xl">Airbnb fluidity, career-grade trust.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">Search, compare, book, message, meet, and track referrals without stitching together five tools.</p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/20 bg-white/[.09] p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 p-3 text-white">
              <Search size={20} aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-100">Search Google L5 backend mentors</span>
            </div>
            <div className="mt-6 space-y-3">
              {mentors.map(m => (
                <div className="rounded-3xl bg-white p-4 text-slate-950 shadow-sm" key={m.name}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <img src={m.img} className="size-12 rounded-2xl bg-slate-200 object-cover" alt={`${m.name}, ${m.role}`} />
                      <div className="min-w-0">
                        <b className="block truncate text-slate-950">{m.name}</b>
                        <p className="text-sm font-medium text-slate-700">{m.role}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <b className="text-slate-950">{m.match}%</b>
                      <p className="text-sm font-bold text-emerald-800">{m.slots}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-[#f8f4e8] p-6 text-slate-950 shadow-2xl shadow-black/20">
              <h3 className="mb-4 text-2xl font-bold text-slate-950">Pick a time</h3>
              <div className="grid grid-cols-2 gap-3">
                {slots.map(s => (
                  <button onClick={() => setSelectedSlot(s)} className={`rounded-2xl border p-4 font-bold text-slate-950 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${selectedSlot === s ? "border-emerald-700 bg-emerald-200" : "border-slate-300 bg-white hover:border-slate-500"}`} key={s}>{s}</button>
                ))}
              </div>
              <button className="mt-5 w-full rounded-full bg-slate-950 py-3 font-bold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Confirm {selectedSlot}</button>
            </div>
            <div className="rounded-[2rem] bg-white p-6 text-slate-950 shadow-2xl shadow-black/20">
              <Video className="mb-4 text-emerald-700" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-slate-950">Session room</h3>
              <p className="mt-2 text-base leading-7 text-slate-700">Video, notes, resume annotations, chat, and post-call feedback summary live together.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm"><MessageSquare size={12} className="inline" aria-hidden="true" /> secure chat</span>
                <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm"><Play size={12} className="inline" aria-hidden="true" /> HD video</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <SectionTitle eyebrow="Dashboards" title="Two sides of a healthy marketplace." text="Candidates see progress and next actions. Employees see availability, outcomes, analytics, and earnings without admin drag." />
        <div className="mx-auto mb-6 flex max-w-7xl justify-center gap-2 rounded-full bg-slate-100 p-2 w-fit">{["Candidate", "Employee"].map(v => <button onClick={() => setView(v)} className={`rounded-full px-5 py-2 text-sm font-bold ${view === v ? "bg-slate-950 text-white" : "text-slate-600"}`} key={v}>{v}</button>)}</div>
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3"><div className="rounded-[2rem] border border-border bg-white p-6 lg:col-span-2"><div className="flex items-center justify-between"><h3 className="text-2xl font-bold">{view} analytics</h3><BarChart3 className="text-emerald-600" /></div><div className="relative h-72 pt-8">
                  <div className="absolute inset-x-0 top-10 space-y-12">
                    {["100%", "75%", "50%", "25%"].map((label) => (
                      <div className="flex items-center gap-3" key={label}>
                        <span className="w-10 font-mono text-[10px] font-bold text-slate-400">{label}</span>
                        <div className="h-px flex-1 bg-slate-200" />
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-12 right-0 top-8 flex items-end justify-between gap-3">
                    {chartData.map((point) => (
                      <div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={point.m}>
                        <div className={`flex w-full items-end justify-center rounded-t-2xl bg-gradient-to-t from-emerald-500/15 to-emerald-500/0 ${point.height}`}>
                          <div className="h-[78%] w-full max-w-12 rounded-t-2xl bg-emerald-500 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400" />
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-500">{point.m}</span>
                      </div>
                    ))}
                  </div>
                </div></div><div className="space-y-4"><div className="rounded-[2rem] bg-slate-950 p-6 text-white"><DollarSign className="mb-8 text-emerald-300" /><p className="text-sm text-white/60">{view === "Employee" ? "June earnings" : "Subscription"}</p><h3 className="mt-1 text-4xl font-black">{view === "Employee" ? "$6,950" : "$149/mo"}</h3></div>{["Profile strength 84%", "Referral status: manager review", "Feedback summary ready"].map(x => <div className="flex items-center gap-3 rounded-3xl border border-border bg-white p-4" key={x}><Check className="text-emerald-600" /><span className="font-bold">{x}</span></div>)}</div></div>
      </section>

      <section className="px-5 pb-20 md:px-8"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">{[{i:ShieldCheck,t:"Trust & safety",d:"Verified work identities, policy-safe referral guidance, review moderation."},{i:Sparkles,t:"AI matching",d:"Skills, target companies, seniority, role family, and availability scored transparently."},{i:FileText,t:"Feedback summaries",d:"Actionable notes, resume deltas, interview risks, and next-step checklists."},{i:Clock3,t:"Liquidity tools",d:"Waitlists, instant-book slots, mentor utilization, and dynamic recommendations."}].map(({i:Icon,t,d}) => <div className="rounded-[2rem] border border-border bg-card p-6" key={t}><Icon className="mb-6 text-emerald-600" /><h3 className="text-xl font-bold">{t}</h3><p className="mt-3 text-slate-600">{d}</p></div>)}</div></section>

      <footer className="border-t border-border px-5 py-10 md:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row"><div className="font-['Fraunces'] text-3xl font-bold">ReferLoop</div><p className="max-w-xl text-slate-600">Designed by Kendall Gay of Seattle, WA. A polished concept covering responsive web, native-style mobile flows, wireframes, high-fidelity product surfaces, and marketplace operations.</p><button className="rounded-full bg-emerald-500 px-6 py-3 font-extrabold text-slate-950">Start onboarding</button></div></footer>
    </main>
  );
}

export default App;
