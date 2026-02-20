// import React from "react";
// import { motion } from "framer-motion";
// import { Flame, Wheat, CheckCircle2 } from "lucide-react";

// function cn(...xs) {
//   return xs.filter(Boolean).join(" ");
// }

// const cards = [
//   {
//     id: "chilli",
//     title: "Chilli",
//     subtitle: "Leaf disease detection",
//     icon: Flame,
//     gradient: "from-rose-500/15 via-emerald-500/10 to-lime-500/15",
//     ring: "ring-rose-200/70 dark:ring-rose-900/40",
//   },
//   {
//     id: "rice",
//     title: "Rice",
//     subtitle: "Leaf disease detection",
//     icon: Wheat,
//     gradient: "from-amber-500/15 via-emerald-500/10 to-lime-500/15",
//     ring: "ring-amber-200/70 dark:ring-amber-900/40",
//   },
// ];

// export default function PlantPicker({ value, onChange }) {
//   return (
//     <div className="rounded-3xl border border-emerald-100/70 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-emerald-900/40 dark:bg-slate-950/40">
//       <div className="flex items-start justify-between gap-4">
//         <div>
//           <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Choose plant type</div>
//           <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
//             You must pick <span className="font-semibold">Chilli</span> or <span className="font-semibold">Rice</span> before predicting.
//           </div>
//         </div>
//         <div className="rounded-2xl bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900/40">
//           Required
//         </div>
//       </div>

//       <div className="mt-5 grid gap-4 md:grid-cols-2">
//         {cards.map((c) => {
//           const selected = value === c.id;
//           const Icon = c.icon;
//           return (
//             <motion.button
//               key={c.id}
//               whileHover={{ y: -2 }}
//               whileTap={{ scale: 0.99 }}
//               onClick={() => onChange?.(c.id)}
//               className={cn(
//                 "relative overflow-hidden rounded-3xl border p-5 text-left transition",
//                 "border-emerald-100/70 bg-white/70 hover:bg-white",
//                 "dark:border-emerald-900/40 dark:bg-slate-950/30 dark:hover:bg-slate-950/45",
//                 "ring-1",
//                 selected ? c.ring : "ring-transparent"
//               )}
//             >
//               <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br", c.gradient)} />
//               <div className="relative flex items-start justify-between gap-4">
//                 <div className="flex items-start gap-3">
//                   <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/75 ring-1 ring-emerald-100 backdrop-blur dark:bg-slate-900/55 dark:ring-emerald-900/40">
//                     <Icon className="h-6 w-6 text-emerald-700 dark:text-emerald-300" />
//                   </div>
//                   <div>
//                     <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">{c.title}</div>
//                     <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{c.subtitle}</div>
//                   </div>
//                 </div>

//                 {selected ? (
//                   <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
//                     <CheckCircle2 className="h-4 w-4" />
//                     Selected
//                   </div>
//                 ) : (
//                   <div className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-emerald-100 dark:bg-slate-900/55 dark:text-slate-200 dark:ring-emerald-900/40">
//                     Tap to select
//                   </div>
//                 )}
//               </div>

//               <div className="relative mt-4 text-xs text-slate-500 dark:text-slate-400">
//                 Model will route to <span className="font-semibold">/{c.id}</span> pipeline later.
//               </div>
//             </motion.button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// src/components/PlantPicker.jsx
import { Sprout, Wheat } from "lucide-react";

export default function PlantPicker({ value, onChange }) {
  const btnBase =
    "group inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-extrabold transition";
  const active = "border-emerald-200 bg-emerald-500 text-white shadow-lg shadow-emerald-200";
  const idle = "border-emerald-100 bg-white text-slate-700 hover:bg-emerald-50";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange?.("rice")}
        className={`${btnBase} ${value === "rice" ? active : idle}`}
      >
        <Wheat className={`h-4 w-4 ${value === "rice" ? "" : "text-emerald-600"}`} />
        Rice
      </button>

      <button
        type="button"
        onClick={() => onChange?.("chilli")}
        className={`${btnBase} ${value === "chilli" ? active : idle}`}
      >
        <Sprout className={`h-4 w-4 ${value === "chilli" ? "" : "text-emerald-600"}`} />
        Chilli
      </button>
    </div>
  );
}
