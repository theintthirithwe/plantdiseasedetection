import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, Trash2, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import PlantPicker from "../components/PlantPicker";
import UploadCard from "../components/UploadCard";
import RecentScans from "../components/RecentScans";
import { useToast } from "../components/ToastProvider";

export default function UploadPage() {
  const { toast } = useToast();
  const [plantId, setPlantId] = useState("");
  const [recent, setRecent] = useState([]);

  const sorted = useMemo(
    () => [...recent].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8),
    [recent]
  );

  function addResult(r) {
    setRecent((prev) => [r, ...prev].slice(0, 8));
  }

  function clearAll() {
    setRecent([]);
    toast({ type: "info", title: "Cleared", message: "Recent scans removed." });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      {/* top ambient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="absolute top-20 -right-28 h-80 w-80 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-emerald-100/60 bg-white/65 backdrop-blur dark:border-emerald-900/30 dark:bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">PlantCare AI</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Choose plant → Upload → Diagnose</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-emerald-900/40 dark:bg-slate-950/35 dark:text-slate-100 dark:hover:bg-slate-950/55"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>

            {sorted.length > 0 && (
              <button
                onClick={clearAll}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-emerald-900/40 dark:bg-slate-950/35 dark:text-slate-100 dark:hover:bg-slate-950/55"
              >
                <Trash2 className="h-4 w-4 text-rose-500" />
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <PlantPicker
            value={plantId}
            onChange={(id) => {
              setPlantId(id);
              toast({ type: "success", title: "Plant selected", message: `${id.toUpperCase()} model is active.` });
            }}
          />
        </motion.div>

        <div className="mt-6">
          <UploadCard plantId={plantId} onResult={addResult} />
        </div>

        <RecentScans items={sorted} />
      </main>
    </div>
  );
}
