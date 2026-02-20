// // src/pages/DiseasePage.jsx
// import { useMemo, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { diseaseInfo } from "../data/diseaseInfo";
// import {
//   ArrowLeft,
//   AlertTriangle,
//   ShieldCheck,
//   Microscope,
//   Leaf,
//   Bug,
//   Activity,
//   Copy,
//   CheckCircle2,
//   Info,
//   Sparkles,
// } from "lucide-react";

// function pillColor(sev) {
//   const s = (sev || "").toLowerCase();
//   if (s.includes("high")) return "bg-rose-500 text-white";
//   if (s.includes("medium")) return "bg-amber-500 text-white";
//   return "bg-emerald-500 text-white";
// }

// function meterColor(sev) {
//   const s = (sev || "").toLowerCase();
//   if (s.includes("high")) return "from-rose-500 to-rose-400";
//   if (s.includes("medium")) return "from-amber-500 to-amber-400";
//   return "from-emerald-500 to-emerald-400";
// }

// function iconForType(type) {
//   const t = (type || "").toLowerCase();
//   if (t.includes("viral")) return <Activity className="h-5 w-5" />;
//   if (t.includes("bacterial")) return <Microscope className="h-5 w-5" />;
//   if (t.includes("fungal")) return <Leaf className="h-5 w-5" />;
//   if (t.includes("insect")) return <Bug className="h-5 w-5" />;
//   return <ShieldCheck className="h-5 w-5" />;
// }

// function Card({ title, icon, children }) {
//   return (
//     <div className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-sm backdrop-blur">
//       <div className="mb-3 flex items-center gap-2">
//         <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-200">
//           {icon}
//         </div>
//         <h2 className="text-base font-black text-slate-900">{title}</h2>
//       </div>
//       {children}
//     </div>
//   );
// }

// function List({ items }) {
//   if (!items?.length) return null;
//   return (
//     <ul className="grid gap-2">
//       {items.map((x, i) => (
//         <li
//           key={i}
//           className="rounded-2xl bg-emerald-50/60 px-4 py-3 text-sm text-slate-700 ring-1 ring-emerald-100 transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md"
//         >
//           {x}
//         </li>
//       ))}
//     </ul>
//   );
// }

// function Tabs({ value, onChange, tabs }) {
//   return (
//     <div className="flex flex-wrap gap-2">
//       {tabs.map((t) => {
//         const active = t.value === value;
//         return (
//           <button
//             key={t.value}
//             onClick={() => onChange(t.value)}
//             className={[
//               "rounded-2xl px-4 py-2 text-sm font-extrabold transition",
//               active
//                 ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
//                 : "border border-emerald-100 bg-white/70 text-slate-700 hover:bg-emerald-50",
//             ].join(" ")}
//             type="button"
//           >
//             {t.label}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

// export default function DiseasePage() {
//   const nav = useNavigate();
//   const { plant, label } = useParams();

//   const decodedLabel = useMemo(() => decodeURIComponent(label || ""), [label]);
//   const info = diseaseInfo?.[plant]?.[decodedLabel];

//   const [tab, setTab] = useState("symptoms");
//   const [done, setDone] = useState(() => ({}));
//   const [copied, setCopied] = useState(false);

//   if (!info) {
//     return (
//       <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-white p-8">
//         <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-100 bg-white/70 p-6 shadow-xl backdrop-blur">
//           <button
//             onClick={() => nav(-1)}
//             className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back
//           </button>

//           <div className="mt-6 rounded-3xl bg-rose-50 p-5 ring-1 ring-rose-100">
//             <div className="flex items-center gap-2 text-rose-700">
//               <AlertTriangle className="h-5 w-5" />
//               <div className="font-black">Disease info not found</div>
//             </div>
//             <div className="mt-2 text-sm text-rose-700/80">
//               Missing: <b>{plant}</b> / <b>{decodedLabel}</b>
//             </div>
//             <div className="mt-3 text-sm text-slate-700">
//               Add it in <code className="font-bold">src/data/diseaseInfo.js</code>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const tabs = [
//     { value: "symptoms", label: "Symptoms" },
//     { value: "causes", label: "Causes" },
//     { value: "treatment", label: "Treatment" },
//     { value: "prevention", label: "Prevention" },
//     { value: "extra", label: "Extra" },
//   ];

//   const doNow = info.whatToDoNow || [];
//   const severityWidth =
//     (info.severity || "").toLowerCase().includes("high")
//       ? 92
//       : (info.severity || "").toLowerCase().includes("medium")
//         ? 64
//         : 36;

//   async function copyName() {
//     try {
//       await navigator.clipboard.writeText(decodedLabel);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 900);
//     } catch {
//       // ignore
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-white">
//       {/* header */}
//       <div className="sticky top-0 z-20 border-b border-emerald-100 bg-white/60 backdrop-blur">
//         <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4">
//           <button
//             onClick={() => nav(-1)}
//             className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back
//           </button>

//           <div className="text-right">
//             <div className="text-xs font-bold text-emerald-700">Disease Details</div>
//             <div className="text-sm font-black text-slate-900">{info.plantDisplay}</div>
//           </div>
//         </div>
//       </div>

//       <div className="mx-auto max-w-5xl px-5 py-6">
//         {/* hero */}
//         <div className="rounded-[2rem] border border-emerald-100 bg-white/70 p-6 shadow-xl backdrop-blur">
//           <div className="flex flex-wrap items-start justify-between gap-4">
//             <div className="max-w-2xl">
//               <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-100">
//                 {iconForType(info.type)}
//                 <span>{info.type}</span>
//               </div>

//               <div className="mt-3 flex flex-wrap items-center gap-2">
//                 <h1 className="text-2xl font-black text-slate-900">{decodedLabel}</h1>

//                 <button
//                   onClick={copyName}
//                   className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-emerald-50"
//                   type="button"
//                   title="Copy label"
//                 >
//                   {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
//                   {copied ? "Copied" : "Copy"}
//                 </button>
//               </div>

//               <div className="mt-2 text-sm text-slate-600">
//                 Scientific name:{" "}
//                 <span className="font-bold text-slate-900">{info.scientific}</span>
//               </div>

//               {info.overview && (
//                 <div className="mt-3 rounded-3xl bg-emerald-50/60 p-4 text-sm text-slate-700 ring-1 ring-emerald-100">
//                   <div className="flex items-center gap-2 font-black text-slate-900">
//                     <Sparkles className="h-4 w-4 text-emerald-600" />
//                     Quick summary
//                   </div>
//                   <div className="mt-1">{info.overview}</div>
//                 </div>
//               )}
//             </div>

//             <div className="grid gap-3">
//               <div className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-black ${pillColor(info.severity)}`}>
//                 Severity: {info.severity}
//               </div>

//               <div className="rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-emerald-100">
//                 <div className="text-xs font-bold text-slate-600">Typical impact</div>
//                 <div className="text-sm font-extrabold text-slate-900">{info.typicalLoss}</div>
//                 <div className="mt-2 h-2 w-full rounded-full bg-emerald-100">
//                   <div
//                     className={`h-2 rounded-full bg-gradient-to-r ${meterColor(info.severity)} transition-all`}
//                     style={{ width: `${severityWidth}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* do now checklist */}
//           {!!doNow.length && (
//             <div className="mt-5 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-500 p-5 text-white shadow-lg shadow-emerald-200">
//               <div className="text-xs font-bold opacity-90">What to do now (tap to mark done)</div>

//               <div className="mt-3 grid gap-2">
//                 {doNow.map((x, i) => {
//                   const key = `do_${i}`;
//                   const checked = !!done[key];
//                   return (
//                     <button
//                       key={key}
//                       onClick={() => setDone((p) => ({ ...p, [key]: !p[key] }))}
//                       type="button"
//                       className={[
//                         "flex items-start gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition",
//                         checked ? "bg-white/25 ring-1 ring-white/30" : "bg-white/15 hover:bg-white/20",
//                       ].join(" ")}
//                     >
//                       <span className="mt-0.5">
//                         {checked ? <CheckCircle2 className="h-5 w-5" /> : <Info className="h-5 w-5" />}
//                       </span>
//                       <span className={checked ? "line-through opacity-90" : ""}>{x}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* tabs */}
//           <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
//             <Tabs value={tab} onChange={setTab} tabs={tabs} />

//             <button
//               onClick={() => nav("/upload")}
//               className="rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
//               type="button"
//             >
//               Back to Upload
//             </button>
//           </div>
//         </div>

//         {/* tab content */}
//         <div className="mt-6 grid gap-4 lg:grid-cols-2">
//           {tab === "symptoms" && (
//             <Card title="Symptoms" icon={<AlertTriangle className="h-5 w-5" />}>
//               <List items={info.symptoms} />
//             </Card>
//           )}

//           {tab === "causes" && (
//             <Card title="Likely causes" icon={<Microscope className="h-5 w-5" />}>
//               <List items={info.causes} />
//             </Card>
//           )}

//           {tab === "treatment" && (
//             <Card title="Treatment" icon={<ShieldCheck className="h-5 w-5" />}>
//               <List items={info.treatment} />
//             </Card>
//           )}

//           {tab === "prevention" && (
//             <Card title="Prevention" icon={<Leaf className="h-5 w-5" />}>
//               <List items={info.prevention} />
//             </Card>
//           )}

//           {tab === "extra" && (
//             <>
//               <Card title="How it spreads" icon={<Activity className="h-5 w-5" />}>
//                 <List items={info.spread} />
//               </Card>

//               <Card title="Photo tips (better accuracy)" icon={<Sparkles className="h-5 w-5" />}>
//                 <List items={info.photoTips} />
//               </Card>

//               {!!info.watchOut?.length && (
//                 <Card title="Watch out (common confusion)" icon={<AlertTriangle className="h-5 w-5" />}>
//                   <List items={info.watchOut} />
//                 </Card>
//               )}
//             </>
//           )}
//         </div>

//         {/* disclaimer */}
        
//       </div>
//     </div>
//   );
// }


// src/pages/DiseasePage.jsx
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { diseaseInfo } from "../data/diseaseInfo";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  AlertTriangle,
  ShieldCheck,
  Microscope,
  Leaf,
  Bug,
  Activity,
  Copy,
  CheckCircle2,
  Info,
  Sparkles,
  Upload,
} from "lucide-react";

function pillColor(sev) {
  const s = (sev || "").toLowerCase();
  if (s.includes("high")) return "bg-rose-500 text-white";
  if (s.includes("medium")) return "bg-amber-500 text-white";
  return "bg-emerald-600 text-white";
}

function meterColor(sev) {
  const s = (sev || "").toLowerCase();
  if (s.includes("high")) return "from-rose-500 to-rose-400";
  if (s.includes("medium")) return "from-amber-500 to-amber-400";
  return "from-emerald-600 to-emerald-500";
}

function iconForType(type) {
  const t = (type || "").toLowerCase();
  if (t.includes("viral")) return <Activity className="h-5 w-5" />;
  if (t.includes("bacterial")) return <Microscope className="h-5 w-5" />;
  if (t.includes("fungal")) return <Leaf className="h-5 w-5" />;
  if (t.includes("insect")) return <Bug className="h-5 w-5" />;
  return <ShieldCheck className="h-5 w-5" />;
}

function Card({ title, icon, children }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-xl backdrop-blur"
      whileHover={{ y: -2 }}
    >
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
          {icon}
        </div>
        <h2 className="text-base font-black text-slate-900">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
}

function List({ items }) {
  if (!items?.length) {
    return (
      <div className="rounded-2xl bg-white/80 p-4 text-sm text-slate-600 ring-1 ring-emerald-100">
        No data available yet.
      </div>
    );
  }

  return (
    <ul className="grid gap-2">
      {items.map((x, i) => (
        <li
          key={i}
          className="rounded-2xl bg-emerald-50/60 px-4 py-3 text-sm text-slate-700 ring-1 ring-emerald-100 transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md"
        >
          {x}
        </li>
      ))}
    </ul>
  );
}

function Tabs({ value, onChange, tabs }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={[
              "rounded-2xl px-4 py-2 text-sm font-extrabold transition",
              active
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                : "border border-emerald-100 bg-white/70 text-slate-700 hover:bg-emerald-50",
            ].join(" ")}
            type="button"
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function NavBar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand (same as HomePage style) */}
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
  );
}

export default function DiseasePage() {
  const nav = useNavigate();
  const { plant, label } = useParams();

  const decodedLabel = useMemo(() => decodeURIComponent(label || ""), [label]);
  const info = diseaseInfo?.[plant]?.[decodedLabel];

  const [tab, setTab] = useState("symptoms");
  const [done, setDone] = useState(() => ({}));
  const [copied, setCopied] = useState(false);

  const tabs = [
    { value: "symptoms", label: "Symptoms" },
    { value: "causes", label: "Causes" },
    { value: "treatment", label: "Treatment" },
    { value: "prevention", label: "Prevention" },
    { value: "extra", label: "Extra" },
  ];

  async function copyName() {
    try {
      await navigator.clipboard.writeText(decodedLabel);
      setCopied(true);
      setTimeout(() => setCopied(false), 900);
    } catch {
      // ignore
    }
  }

  const doNow = info?.whatToDoNow || [];
  const severityWidth =
    (info?.severity || "").toLowerCase().includes("high")
      ? 92
      : (info?.severity || "").toLowerCase().includes("medium")
      ? 64
      : 36;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-emerald-50">
      <NavBar />

      <main className="mx-auto max-w-6xl px-4 py-7">
        {!info ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-emerald-100 bg-white/70 p-6 shadow-xl backdrop-blur"
          >
            <button
              onClick={() => nav(-1)}
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
              type="button"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            <div className="mt-6 rounded-3xl bg-rose-50 p-5 ring-1 ring-rose-100">
              <div className="flex items-center gap-2 text-rose-700">
                <AlertTriangle className="h-5 w-5" />
                <div className="font-black">Disease info not found</div>
              </div>
              <div className="mt-2 text-sm text-rose-700/80">
                Missing: <b>{plant}</b> / <b>{decodedLabel}</b>
              </div>
              <div className="mt-3 text-sm text-slate-700">
                Add it in{" "}
                <code className="font-bold">src/data/diseaseInfo.js</code>
              </div>
            </div>
          </motion.div>
        ) : (
          <>
            {/* HERO (matching Home card vibe) */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32 }}
              className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/70 p-6 shadow-xl backdrop-blur"
            >
              {/* soft glow blobs */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-200/50 blur-3xl" />
              <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-emerald-100/70 blur-3xl" />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-100">
                    {iconForType(info.type)}
                    <span>{info.type}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-black text-slate-900">
                      {decodedLabel}
                    </h1>

                    <button
                      onClick={copyName}
                      className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-emerald-50"
                      type="button"
                      title="Copy label"
                    >
                      {copied ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <div className="mt-2 text-sm text-slate-600">
                    Scientific name:{" "}
                    <span className="font-bold text-slate-900">
                      {info.scientific}
                    </span>
                  </div>

                  {info.overview && (
                    <div className="mt-3 rounded-3xl bg-emerald-50/60 p-4 text-sm text-slate-700 ring-1 ring-emerald-100">
                      <div className="flex items-center gap-2 font-black text-slate-900">
                        <Sparkles className="h-4 w-4 text-emerald-600" />
                        Quick summary
                      </div>
                      <div className="mt-1">{info.overview}</div>
                    </div>
                  )}

                  {/* actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => nav(-1)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-800 hover:bg-emerald-50"
                      type="button"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>

                    <Link
                      to="/upload"
                      className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700"
                    >
                      <Upload className="h-4 w-4" />
                      New scan
                    </Link>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div
                    className={[
                      "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-black shadow-lg",
                      pillColor(info.severity),
                    ].join(" ")}
                  >
                    Severity: {info.severity}
                  </div>

                  <div className="rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-emerald-100">
                    <div className="text-xs font-bold text-slate-600">
                      Typical impact
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {info.typicalLoss}
                    </div>

                    <div className="mt-2 h-2 w-full rounded-full bg-emerald-100">
                      <div
                        className={[
                          "h-2 rounded-full bg-gradient-to-r transition-all",
                          meterColor(info.severity),
                        ].join(" ")}
                        style={{ width: `${severityWidth}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* DO NOW checklist */}
              {!!doNow.length && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.25 }}
                  className="mt-5 rounded-3xl bg-gradient-to-br from-emerald-600 to-green-600 p-5 text-white shadow-lg shadow-emerald-200"
                >
                  <div className="text-xs font-bold opacity-90">
                    What to do now (tap to mark done)
                  </div>

                  <div className="mt-3 grid gap-2">
                    {doNow.map((x, i) => {
                      const key = `do_${i}`;
                      const checked = !!done[key];
                      return (
                        <button
                          key={key}
                          onClick={() =>
                            setDone((p) => ({ ...p, [key]: !p[key] }))
                          }
                          type="button"
                          className={[
                            "flex items-start gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition",
                            checked
                              ? "bg-white/25 ring-1 ring-white/30"
                              : "bg-white/15 hover:bg-white/20",
                          ].join(" ")}
                        >
                          <span className="mt-0.5">
                            {checked ? (
                              <CheckCircle2 className="h-5 w-5" />
                            ) : (
                              <Info className="h-5 w-5" />
                            )}
                          </span>
                          <span className={checked ? "line-through opacity-90" : ""}>
                            {x}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* tabs row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Tabs value={tab} onChange={setTab} tabs={tabs} />

                <button
                  onClick={() => nav("/upload")}
                  className="rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
                  type="button"
                >
                  Back to Upload
                </button>
              </div>
            </motion.section>

            {/* TAB CONTENT */}
            <section className="mt-6 grid gap-4 lg:grid-cols-2">
              <AnimatePresence mode="wait">
                {tab === "symptoms" && (
                  <motion.div
                    key="symptoms"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Card title="Symptoms" icon={<AlertTriangle className="h-5 w-5" />}>
                      <List items={info.symptoms} />
                    </Card>
                  </motion.div>
                )}

                {tab === "causes" && (
                  <motion.div
                    key="causes"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Card title="Likely causes" icon={<Microscope className="h-5 w-5" />}>
                      <List items={info.causes} />
                    </Card>
                  </motion.div>
                )}

                {tab === "treatment" && (
                  <motion.div
                    key="treatment"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Card title="Treatment" icon={<ShieldCheck className="h-5 w-5" />}>
                      <List items={info.treatment} />
                    </Card>
                  </motion.div>
                )}

                {tab === "prevention" && (
                  <motion.div
                    key="prevention"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Card title="Prevention" icon={<Leaf className="h-5 w-5" />}>
                      <List items={info.prevention} />
                    </Card>
                  </motion.div>
                )}

                {tab === "extra" && (
                  <motion.div
                    key="extra"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="grid gap-4 lg:col-span-2 lg:grid-cols-2"
                  >
                    <Card title="How it spreads" icon={<Activity className="h-5 w-5" />}>
                      <List items={info.spread} />
                    </Card>

                    <Card title="Photo tips (better accuracy)" icon={<Sparkles className="h-5 w-5" />}>
                      <List items={info.photoTips} />
                    </Card>

                    {!!info.watchOut?.length && (
                      <Card title="Watch out (common confusion)" icon={<AlertTriangle className="h-5 w-5" />}>
                        <List items={info.watchOut} />
                      </Card>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </>
        )}
      </main>
    </div>
  );
}