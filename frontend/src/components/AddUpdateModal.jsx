import { useState, useEffect } from "react";

const STATUSES = [
   { key: "investigating", label: "Investigating" },
   { key: "identified",    label: "Identified" },
   { key: "monitoring",    label: "Monitoring" },
   { key: "resolved",      label: "Resolved" },
];

const SEVERITIES = [
   { key: "critical", label: "Critical" },
   { key: "high",     label: "High" },
   { key: "medium",   label: "Medium" },
   { key: "low",      label: "Low" },
];

export default function AddUpdateModal({ isOpen, onClose, onSave, incidentTitle }) {
   const [formData, setFormData] = useState({
      title: "",
      description: "",
      status: "investigating",
      severity: "high",
      impact: "",
   });

   // Close on Escape
   useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
   }, [isOpen, onClose]);

   const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
   };

   const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
      setFormData({ title: "", description: "", status: "investigating", severity: "high", impact: "" });
   };

   if (!isOpen) return null;

   return (
      <div
         className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 backdrop-blur-xs p-4"
         onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
         <div className="w-full max-w-md rounded-xl bg-white shadow-lg ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 pt-6">
               <div>
                  <h2 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">Add Timeline Update</h2>
                  {incidentTitle && (
                     <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        for <span className="font-medium text-neutral-950 dark:text-neutral-50">{incidentTitle}</span>
                     </p>
                  )}
               </div>
               <button
                  onClick={onClose}
                  className="shrink-0 rounded-lg p-1 text-neutral-400 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-300"
               >
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                     <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                  </svg>
               </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 px-6 pb-6">
               <div>
                  <label htmlFor="upd-title" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Update Title
                  </label>
                  <input
                     id="upd-title"
                     name="title"
                     type="text"
                     placeholder="e.g., Mitigation applied"
                     value={formData.title}
                     onChange={handleChange}
                     required
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div>
                  <label htmlFor="upd-description" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Description
                  </label>
                  <textarea
                     id="upd-description"
                     name="description"
                     placeholder="Provide details about this update..."
                     value={formData.description}
                     onChange={handleChange}
                     rows="3"
                     required
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 resize-none"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label htmlFor="upd-status" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Incident Status
                     </label>
                     <select
                        id="upd-status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                     >
                        {STATUSES.map((s) => (
                           <option key={s.key} value={s.key}>{s.label}</option>
                        ))}
                     </select>
                  </div>

                  <div>
                     <label htmlFor="upd-severity" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Severity
                     </label>
                     <select
                        id="upd-severity"
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 capitalize"
                     >
                        {SEVERITIES.map((sev) => (
                           <option key={sev.key} value={sev.key}>{sev.label}</option>
                        ))}
                     </select>
                  </div>
               </div>

               <div>
                  <label htmlFor="upd-impact" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Impact Description
                  </label>
                  <input
                     id="upd-impact"
                     name="impact"
                     type="text"
                     placeholder="e.g., Latency increased for ~10% of requests"
                     value={formData.impact}
                     onChange={handleChange}
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div className="mt-6 flex gap-2 pt-2">
                  <button
                     type="submit"
                     className="flex-1 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                     Post Update
                  </button>
                  <button
                     type="button"
                     onClick={onClose}
                     className="flex-1 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
                  >
                     Cancel
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}
