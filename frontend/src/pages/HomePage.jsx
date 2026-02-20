// src/pages/HomePage.jsx
import UploadCard from "../components/UploadCard";
import RecentScans, { loadScans, saveScans } from "../components/RecentScans";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, Upload, History } from "lucide-react";

function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
      <div className="text-[11px] font-extrabold text-slate-600">{label}</div>
      <div className="text-lg font-black text-slate-900">{value}</div>
    </div>
  );
}

export default function HomePage() {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    setScans(loadScans());
  }, []);

  const stats = useMemo(() => {
    const total = scans.length;
    const rice = scans.filter((s) => s.plant === "rice").length;
    const chilli = scans.filter((s) => s.plant === "chilli").length;
    return { total, rice, chilli };
  }, [scans]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-emerald-50">
      {/* Sticky full-width navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">
                Plant Disease Detection
              </div>
              <div className="text-xs text-slate-600">
                Rice + Chilli • React + Tailwind
              </div>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-2">
            <a
              href="#dashboard"
              className="hidden rounded-xl px-3 py-2 text-sm font-extrabold text-slate-700 hover:bg-white md:inline-flex"
            >
              Dashboard
            </a>
            <a
              href="#recent"
              className="hidden rounded-xl px-3 py-2 text-sm font-extrabold text-slate-700 hover:bg-white md:inline-flex"
            >
              Recent
            </a>

            <Link
              to="/upload"
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700"
            >
              <Upload className="h-4 w-4" />
              Upload
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-7">
        {/* Simple hero */}
        <section className="mb-6 rounded-3xl border border-emerald-100 bg-white/70 p-6 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-2xl font-black text-slate-900">
                Scan leaf diseases fast 🌿
              </div>
              <div className="mt-1 text-sm text-slate-600">
                Choose plant → upload photo → get prediction + confidence → open details.
              </div>
            </div>

            <div className="flex items-center gap-3">
              <StatPill label="Total" value={stats.total} />
              <StatPill label="Rice" value={stats.rice} />
              <StatPill label="Chilli" value={stats.chilli} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-800 hover:bg-emerald-50"
            >
              <History className="h-4 w-4" />
              Go to dashboard
            </a>

            <Link
              to="/upload"
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700"
            >
              <Upload className="h-4 w-4" />
              New scan
            </Link>
          </div>
        </section>

        {/* Main grid */}
        <section id="dashboard" className="grid gap-6 lg:grid-cols-2">
          <UploadCard
            onUpdateScans={(next) => {
              setScans(next);
              saveScans(next);
            }}
          />

          <section id="recent" className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-lg font-black text-slate-900">Recent scans</div>
                <div className="text-sm text-slate-600">Your latest predictions</div>
              </div>

              <button
                onClick={() => {
                  setScans([]);
                  saveScans([]);
                }}
                className="rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
              >
                Clear
              </button>
            </div>

            <RecentScans
              scans={scans}
              onClear={() => {
                setScans([]);
                saveScans([]);
              }}
            />
          </section>
        </section>

        {/* Footer */}
        
      </main>
    </div>
  );
}