import { ArrowRight, CalendarClock, ShieldCheck, Sparkles, Users, Wallet2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.22),_transparent_32%),linear-gradient(135deg,_#05010f_0%,_#1f103d_45%,_#4c1d95_100%)] text-white">
      <div className="flex h-full w-full items-center justify-center px-6 py-8 lg:px-10">
        <div className="grid h-full w-full max-w-[1700px] gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex h-full flex-col justify-between rounded-[2rem] border border-white/15 bg-black/35 p-8 shadow-2xl shadow-purple-950/50 backdrop-blur-xl md:p-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-sm text-purple-200">
              <Sparkles size={16} />
              Modern HR Operations
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Run your HR operations with confidence.
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-slate-300 sm:text-xl">
              Manage employees, attendance, leave, payroll and company settings from one elegant workspace built for growing teams.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/login?mode=register")}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:scale-[1.02]"
              >
                Get Started
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("/login")}
                className="rounded-2xl border border-white/20 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Login
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <Users className="mb-2 text-violet-300" size={20} />
                <p className="font-semibold">Employees</p>
                <p className="mt-1 text-sm text-slate-400">Track teams and profiles</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <CalendarClock className="mb-2 text-violet-300" size={20} />
                <p className="font-semibold">Attendance</p>
                <p className="mt-1 text-sm text-slate-400">Monitor daily presence</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <Wallet2 className="mb-2 text-violet-300" size={20} />
                <p className="font-semibold">Payroll</p>
                <p className="mt-1 text-sm text-slate-400">Handle salary workflows</p>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col justify-between rounded-[2rem] border border-white/15 bg-gradient-to-br from-slate-950/80 to-purple-950/60 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300">HR Suite</p>
                <h2 className="text-2xl font-semibold">Everything in one place</h2>
              </div>
              <div className="rounded-2xl border border-violet-400/30 bg-violet-500/10 p-3">
                <ShieldCheck className="text-violet-200" size={22} />
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["Smart approvals", "Leave requests, attendance updates and payroll entries stay organized."],
                ["Live insights", "View summaries for people, payroll and monthly operations in seconds."],
                ["Secure access", "Role-based workflows and protected HR data for every admin."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-slate-400">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-violet-400/20 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 p-5">
              <p className="text-sm text-violet-200">Trusted by modern HR teams</p>
              <p className="mt-2 text-3xl font-semibold">24/7 visibility</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
