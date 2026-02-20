// import React from "react";
// import { AnimatePresence, motion } from "framer-motion";

// function timeAgo(iso) {
//   const ms = Date.now() - new Date(iso).getTime();
//   const s = Math.floor(ms / 1000);
//   if (s < 60) return `${s}s ago`;
//   const m = Math.floor(s / 60);
//   if (m < 60) return `${m}m ago`;
//   const h = Math.floor(m / 60);
//   if (h < 24) return `${h}h ago`;
//   const d = Math.floor(h / 24);
//   return `${d}d ago`;
// }

// export default function RecentScans({ items }) {
//   return (
//     <div className="mt-8">
//       <div className="flex items-end justify-between gap-4">
//         <div>
//           <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Recent scans</div>
//           <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
//             Latest predictions from this session.
//           </div>
//         </div>
//         <div className="text-xs text-slate-500 dark:text-slate-400">Showing {items.length}/8</div>
//       </div>

//       <div className="mt-4 grid gap-3">
//         <AnimatePresence initial={false}>
//           {items.length === 0 ? (
//             <motion.div
//               initial={{ opacity: 0, y: 6 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="rounded-2xl border border-emerald-100/70 bg-white/60 p-4 text-sm text-slate-600 shadow-sm backdrop-blur dark:border-emerald-900/40 dark:bg-slate-950/35 dark:text-slate-300"
//             >
//               No scans yet. Choose plant → upload leaf image → Diagnose.
//             </motion.div>
//           ) : (
//             items.map((r) => (
//               <motion.div
//                 key={r.id}
//                 layout
//                 initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
//                 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//                 exit={{ opacity: 0, y: 10, filter: "blur(6px)" }}
//                 transition={{ duration: 0.2, ease: "easeOut" }}
//                 className="rounded-2xl border border-emerald-100/70 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-emerald-900/40 dark:bg-slate-950/40"
//               >
//                 <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
//                   <div className="min-w-0">
//                     <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
//                       {r.fileName}
//                     </div>
//                     <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                       {timeAgo(r.createdAt)} • Plant: <span className="font-semibold">{r.plantId}</span>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900/40">
//                       {(r.confidence * 100).toFixed(0)}%
//                     </span>
//                     <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-800 ring-1 ring-emerald-100 dark:bg-slate-950/35 dark:text-slate-100 dark:ring-emerald-900/40">
//                       {r.disease}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="mt-3 text-sm text-slate-700 dark:text-slate-200">
//                   <span className="font-semibold">Advice:</span> {r.advice}
//                 </div>
//               </motion.div>
//             ))
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// src/components/RecentScans.jsx
import { Clock, Trash2 } from "lucide-react";
import { pct } from "../api";

const LS_KEY = "capstone_recent_scans_v2";

function fmt(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

export function loadScans() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveScans(scans) {
  localStorage.setItem(LS_KEY, JSON.stringify(scans));
}

export default function RecentScans({ scans, onClear }) {
  return (
    <div className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-xl backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-emerald-700" />
          <div>
            <div className="text-lg font-black">Recent scans</div>
            <div className="text-sm text-slate-600">Saved</div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>

      <div className="space-y-3">
        {scans?.length ? (
          scans.map((s) => {
            const status = s?.result?.status || "—";
            const pill =
              status === "CONFIDENT"
                ? "bg-emerald-50 text-emerald-700"
                : status === "UNCERTAIN"
                ? "bg-amber-50 text-amber-700"
                : "bg-slate-100 text-slate-700";

            return (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white/60 p-3 hover:bg-white/80"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={s.thumb}
                    alt="thumb"
                    className="h-12 w-12 rounded-xl object-cover ring-1 ring-emerald-100"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-black text-slate-900">
                      {s.result?.label || "—"} • {pct(s.result?.confidence || 0)}
                    </div>
                    <div className="truncate text-xs text-slate-600">
                      {s.plant} • {fmt(s.createdAt)} • {s.filename}
                    </div>
                  </div>
                </div>

                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-extrabold ${pill}`}>
                  {status}
                </span>
              </div>
            );
          })
        ) : (
          <div className="rounded-2xl border border-emerald-100 bg-white/60 p-4 text-sm text-slate-600">
            No scans yet. Upload an image and predict.
          </div>
        )}
      </div>
    </div>
  );
}
