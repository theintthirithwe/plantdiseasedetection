// // src/components/UploadCard.jsx
// import { useEffect, useMemo, useRef, useState } from "react";
// import { predictPlant, pct } from "../api";
// import PlantPicker from "./PlantPicker";
// import { useToast } from "./ToastProvider";
// import {
//   UploadCloud,
//   Sparkles,
//   ShieldCheck,
//   Loader2,
//   Info,
//   RotateCcw,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const LS_KEY = "capstone_recent_scans_v2";

// function toBase64(file) {
//   return new Promise((resolve, reject) => {
//     const r = new FileReader();
//     r.onload = () => resolve(String(r.result || ""));
//     r.onerror = reject;
//     r.readAsDataURL(file);
//   });
// }

// export default function UploadCard({ onUpdateScans }) {
//   const toast = useToast();
//   const navigate = useNavigate();
//   const inputRef = useRef(null);

//   const [plant, setPlant] = useState("rice");
//   const [threshold, setThreshold] = useState(0.85);

//   const [drag, setDrag] = useState(false);
//   const [file, setFile] = useState(null);

//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);

//   // Keep preview stable + avoid object URL leaks
//   const [previewUrl, setPreviewUrl] = useState("");

//   useEffect(() => {
//     if (!file) {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//       setPreviewUrl("");
//       return;
//     }
//     const url = URL.createObjectURL(file);
//     setPreviewUrl(url);
//     return () => URL.revokeObjectURL(url);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [file]);

//   const preview = useMemo(() => previewUrl, [previewUrl]);

//   function choose() {
//     inputRef.current?.click();
//   }

//   function acceptFiles(files) {
//     const f = files?.[0];
//     if (!f) return;

//     if (!f.type.startsWith("image/")) {
//       toast.warn("Wrong file", "Upload an image (jpg/png/etc).");
//       return;
//     }

//     // allow selecting same filename again
//     if (inputRef.current) inputRef.current.value = "";

//     setFile(f);
//     setResult(null);
//   }

//   function goToDetails(res) {
//     const p = (res?.plant || plant || "").toLowerCase();
//     const label = res?.label || "";
//     if (!p || !label) return;
//     navigate(`/disease/${encodeURIComponent(p)}/${encodeURIComponent(label)}`);
//   }

//   async function predict() {
//     if (!file) return toast.warn("No image", "Choose an image first.");

//     setLoading(true);
//     setResult(null);

//     try {
//       const res = await predictPlant({ plant, threshold, file });
//       setResult(res);

//       // save recent scan
//       const thumb = await toBase64(file);
//       const scan = {
//         id: crypto.randomUUID(),
//         createdAt: new Date().toISOString(),
//         plant,
//         filename: file.name,
//         thumb,
//         result: res,
//       };

//       const prev = JSON.parse(
// Storage.getItem(LS_KEY) || "[]");
//       const next = [scan, ...prev].slice(0, 20);
//       localStorage.setItem(LS_KEY, JSON.stringify(next));
//       onUpdateScans?.(next);

//       toast.ok("Prediction done", `${res.label} • ${pct(res.confidence)}`);
//     } catch (e) {
//       toast.error("Prediction failed", String(e?.message || e));
//     } finally {
//       setLoading(false);
//     }
//   }

//   function reset() {
//     setFile(null);
//     setResult(null);
//     if (inputRef.current) inputRef.current.value = "";
//   }

//   const statusPill =
//     result?.status === "CONFIDENT" ? (
//       <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
//         <ShieldCheck className="h-4 w-4" />
//         CONFIDENT
//       </span>
//     ) : result?.status ? (
//       <span className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-white">
//         <Sparkles className="h-4 w-4" />
//         UNCERTAIN
//       </span>
//     ) : null;

//   return (
//     <div className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-xl backdrop-blur">
//       {/* Header */}
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <div className="text-lg font-black text-slate-900">Detect disease</div>
//           <div className="text-sm text-slate-600">
//             Choose plant → upload leaf photo → predict
//           </div>
//         </div>
//         {statusPill}
//       </div>

//       {/* Controls */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <PlantPicker
//           value={plant}
//           onChange={(v) => {
//             setPlant(v);
//             setResult(null);
//           }}
//         />

//         <div className="flex flex-wrap items-center gap-3">
//           <div className="rounded-2xl border border-emerald-100 bg-white px-3 py-2">
//             <div className="text-xs font-bold text-slate-600">Threshold</div>
//             <div className="flex items-center gap-2">
//               <input
//                 type="range"
//                 min="0.5"
//                 max="0.95"
//                 step="0.01"
//                 value={threshold}
//                 onChange={(e) => setThreshold(Number(e.target.value))}
//                 className="accent-emerald-600"
//               />
//               <span className="w-14 text-right text-sm font-extrabold text-slate-900">
//                 {threshold.toFixed(2)}
//               </span>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={reset}
//             className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
//           >
//             <RotateCcw className="h-4 w-4" />
//             Reset
//           </button>
//         </div>
//       </div>

//       {/* Drop zone */}
//       <div
//         className={[
//           "mt-4 rounded-3xl border-2 border-dashed p-5 transition",
//           drag
//             ? "border-emerald-400 bg-emerald-50/70"
//             : "border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50/60",
//         ].join(" ")}
//         onDragEnter={(e) => {
//           e.preventDefault();
//           setDrag(true);
//         }}
//         onDragOver={(e) => {
//           e.preventDefault();
//           setDrag(true);
//         }}
//         onDragLeave={(e) => {
//           e.preventDefault();
//           setDrag(false);
//         }}
//         onDrop={(e) => {
//           e.preventDefault();
//           setDrag(false);
//           acceptFiles(e.dataTransfer.files);
//         }}
//       >
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div className="flex items-center gap-3">
//             <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
//               <UploadCloud className="h-6 w-6" />
//             </div>
//             <div>
//               <div className="font-extrabold text-slate-900">Upload image</div>
//               <div className="text-sm text-slate-600">
//                 Click browse or drag & drop
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <input
//               ref={inputRef}
//               type="file"
//               accept="image/*"
//               className="hidden"
//               onChange={(e) => acceptFiles(e.target.files)}
//             />

//             <button
//               type="button"
//               onClick={choose}
//               className="rounded-2xl border border-emerald-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
//             >
//               Browse
//             </button>

//             <button
//               type="button"
//               onClick={predict}
//               disabled={loading}
//               className={[
//                 "rounded-2xl px-5 py-2 text-sm font-black text-white shadow-lg transition",
//                 "bg-emerald-600 shadow-emerald-200",
//                 "hover:-translate-y-0.5 hover:bg-emerald-700 disabled:opacity-60 disabled:hover:translate-y-0",
//               ].join(" ")}
//             >
//               <span className="flex items-center gap-2">
//                 {loading ? (
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                 ) : (
//                   <Sparkles className="h-4 w-4" />
//                 )}
//                 {loading ? "Predicting..." : "Predict"}
//               </span>
//             </button>

//             {result?.label && (
//               <button
//                 type="button"
//                 onClick={() => goToDetails(result)}
//                 className="rounded-2xl border border-emerald-200 bg-white px-4 py-2 text-sm font-extrabold text-emerald-700 hover:bg-emerald-50"
//               >
//                 <span className="inline-flex items-center gap-2">
//                   <Info className="h-4 w-4" />
//                   Details
//                 </span>
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Preview + Result (simpler layout) */}
//         <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr]">
//           {/* Preview */}
//           <div>
//             {preview ? (
//               <img
//                 src={preview}
//                 alt="preview"
//                 className="h-44 w-44 rounded-2xl object-cover ring-1 ring-emerald-100"
//               />
//             ) : (
//               <div className="grid h-44 w-44 place-items-center rounded-2xl bg-white/80 text-sm font-bold text-slate-600 ring-1 ring-emerald-100">
//                 No image
//               </div>
//             )}

//             {file && (
//               <div className="mt-2 max-w-[176px] truncate text-xs text-slate-600">
//                 {file.name}
//               </div>
//             )}
//           </div>

//           {/* Result */}
//           <div>
//             {!result ? (
//               <div className="rounded-2xl border border-emerald-100 bg-white/70 p-4">
//                 <div className="text-sm font-extrabold text-slate-900">Ready ✅</div>
//                 <div className="mt-1 text-sm text-slate-600">
//                   Upload an image and click Predict. Result will show here.
//                 </div>
//               </div>
//             ) : (
//               <div className="rounded-2xl border border-emerald-100 bg-white/80 p-4">
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <div className="text-sm font-black text-slate-900">Result</div>
//                   <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
//                     {(result.plant || plant).toUpperCase()}
//                   </span>
//                 </div>

//                 <div className="mt-3 grid gap-2">
//                   <div className="flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-emerald-100">
//                     <span className="text-sm text-slate-600">Label</span>
//                     <b className="text-sm text-slate-900">{result.label}</b>
//                   </div>

//                   <div className="flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-emerald-100">
//                     <span className="text-sm text-slate-600">Confidence</span>
//                     <b className="text-sm text-slate-900">{pct(result.confidence)}</b>
//                   </div>

//                   <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
//                     <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
//                       <span>Confidence bar</span>
//                       <span className="font-bold">{pct(result.confidence)}</span>
//                     </div>
//                     <div className="h-2 w-full rounded-full bg-emerald-100">
//                       <div
//                         className="h-2 rounded-full bg-emerald-600 transition-all"
//                         style={{
//                           width: `${Math.max(2, (result.confidence || 0) * 100)}%`,
//                         }}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Top 3 */}
//                 {(result.top3 || []).length > 0 && (
//                   <div className="mt-4">
//                     <div className="text-xs font-bold text-slate-600">Top 3</div>
//                     <div className="mt-2 grid gap-2 sm:grid-cols-3">
//                       {(result.top3 || []).map((x, i) => (
//                         <div
//                           key={`${x.label}-${i}`}
//                           className="rounded-2xl border border-emerald-100 bg-white p-3"
//                         >
//                           <div className="text-xs font-black text-slate-900">
//                             #{i + 1} {x.label}
//                           </div>
//                           <div className="mt-1 text-xs text-slate-600">
//                             {pct(x.prob)}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* Raw JSON (optional, still there) */}
//                 <details className="mt-3">
//                   <summary className="cursor-pointer text-xs font-bold text-emerald-700">
//                     Raw JSON
//                   </summary>
//                   <pre className="mt-2 max-h-56 overflow-auto rounded-2xl bg-slate-950 p-3 text-xs text-emerald-100">
// {JSON.stringify(result, null, 2)}
//                   </pre>
//                 </details>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/components/UploadCard.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { predictPlant, pct } from "../api";
import PlantPicker from "./PlantPicker";
import { useToast } from "./ToastProvider";
import {
  UploadCloud,
  Sparkles,
  ShieldCheck,
  Loader2,
  Info,
  RotateCcw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const LS_KEY = "capstone_recent_scans_v2";

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function UploadCard({ onUpdateScans }) {
  const toast = useToast();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [plant, setPlant] = useState("rice");
  const [threshold, setThreshold] = useState(0.85);

  const [drag, setDrag] = useState(false);
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Keep preview stable + avoid object URL leaks
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file]);

  const preview = useMemo(() => previewUrl, [previewUrl]);

  function choose() {
    inputRef.current?.click();
  }

  function acceptFiles(files) {
    const f = files?.[0];
    if (!f) return;

    if (!f.type.startsWith("image/")) {
      toast.warn("Wrong file", "Upload an image (jpg/png/etc).");
      return;
    }

    // allow selecting same filename again
    if (inputRef.current) inputRef.current.value = "";

    setFile(f);
    setResult(null);
  }

  function goToDetails(res) {
    const p = (res?.plant || plant || "").toLowerCase();
    const label = res?.label || "";
    if (!p || !label) return;
    navigate(`/disease/${encodeURIComponent(p)}/${encodeURIComponent(label)}`);
  }

  async function predict() {
    if (!file) return toast.warn("No image", "Choose an image first.");

    setLoading(true);
    setResult(null);

    try {
      const res = await predictPlant({ plant, threshold, file });
      setResult(res);

      // save recent scan
      const thumb = await toBase64(file);
      const scan = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        plant,
        filename: file.name,
        thumb,
        result: res,
      };

      const prev = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      const next = [scan, ...prev].slice(0, 20);
      localStorage.setItem(LS_KEY, JSON.stringify(next));
      onUpdateScans?.(next);

      toast.ok("Prediction done", `${res.label} • ${pct(res.confidence)}`);
    } catch (e) {
      toast.error("Prediction failed", String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setResult(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  const statusPill =
    result?.status === "CONFIDENT" ? (
      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
        <ShieldCheck className="h-4 w-4" />
        CONFIDENT
      </span>
    ) : result?.status ? (
      <span className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-white">
        <Sparkles className="h-4 w-4" />
        UNCERTAIN
      </span>
    ) : null;

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white/70 p-5 shadow-xl backdrop-blur">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-lg font-black text-slate-900">Detect disease</div>
          <div className="text-sm text-slate-600">
            Choose plant → upload leaf photo → predict
          </div>
        </div>
        {statusPill}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PlantPicker
          value={plant}
          onChange={(v) => {
            setPlant(v);
            setResult(null);
          }}
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-emerald-100 bg-white px-3 py-2">
            <div className="text-xs font-bold text-slate-600">Threshold</div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.01"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="accent-emerald-600"
              />
              <span className="w-14 text-right text-sm font-extrabold text-slate-900">
                {threshold.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Drop zone */}
      <div
        className={[
          "mt-4 rounded-3xl border-2 border-dashed p-5 transition",
          drag
            ? "border-emerald-400 bg-emerald-50/70"
            : "border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50/60",
        ].join(" ")}
        onDragEnter={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDrag(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          acceptFiles(e.dataTransfer.files);
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <div className="font-extrabold text-slate-900">Upload image</div>
              <div className="text-sm text-slate-600">
                Click browse or drag & drop
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => acceptFiles(e.target.files)}
            />

            <button
              type="button"
              onClick={choose}
              className="rounded-2xl border border-emerald-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-emerald-50"
            >
              Browse
            </button>

            <button
              type="button"
              onClick={predict}
              disabled={loading}
              className={[
                "rounded-2xl px-5 py-2 text-sm font-black text-white shadow-lg transition",
                "bg-emerald-600 shadow-emerald-200",
                "hover:-translate-y-0.5 hover:bg-emerald-700 disabled:opacity-60 disabled:hover:translate-y-0",
              ].join(" ")}
            >
              <span className="flex items-center gap-2">
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {loading ? "Predicting..." : "Predict"}
              </span>
            </button>

            {result?.label && (
              <button
                type="button"
                onClick={() => goToDetails(result)}
                className="rounded-2xl border border-emerald-200 bg-white px-4 py-2 text-sm font-extrabold text-emerald-700 hover:bg-emerald-50"
              >
                <span className="inline-flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Details
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Preview + Result (simpler layout) */}
        <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr]">
          {/* Preview */}
          <div>
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="h-44 w-44 rounded-2xl object-cover ring-1 ring-emerald-100"
              />
            ) : (
              <div className="grid h-44 w-44 place-items-center rounded-2xl bg-white/80 text-sm font-bold text-slate-600 ring-1 ring-emerald-100">
                No image
              </div>
            )}

            {file && (
              <div className="mt-2 max-w-[176px] truncate text-xs text-slate-600">
                {file.name}
              </div>
            )}
          </div>

          {/* Result */}
          <div>
            {!result ? (
              <div className="rounded-2xl border border-emerald-100 bg-white/70 p-4">
                <div className="text-sm font-extrabold text-slate-900">
                  Ready ✅
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Upload an image and click Predict. Result will show here.
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-emerald-100 bg-white/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-black text-slate-900">Result</div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
                    {(result.plant || plant).toUpperCase()}
                  </span>
                </div>

                <div className="mt-3 grid gap-2">
                  <div className="flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <span className="text-sm text-slate-600">Label</span>
                    <b className="text-sm text-slate-900">{result.label}</b>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <span className="text-sm text-slate-600">Confidence</span>
                    <b className="text-sm text-slate-900">
                      {pct(result.confidence)}
                    </b>
                  </div>

                  <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
                      <span>Confidence bar</span>
                      <span className="font-bold">{pct(result.confidence)}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-emerald-100">
                      <div
                        className="h-2 rounded-full bg-emerald-600 transition-all"
                        style={{
                          width: `${Math.max(
                            2,
                            (result.confidence || 0) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Raw JSON (optional, still there) */}
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-bold text-emerald-700">
                    Raw JSON
                  </summary>
                  <pre className="mt-2 max-h-56 overflow-auto rounded-2xl bg-slate-950 p-3 text-xs text-emerald-100">
{JSON.stringify(result, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}