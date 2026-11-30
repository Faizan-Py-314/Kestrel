import { useEffect } from "react";

const INCIDENT_STATUS = {
   investigating: { label: "Investigating", dot: "bg-amber-500", pill: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20" },
   identified:    { label: "Identified",    dot: "bg-blue-500",  pill: "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20" },
   monitoring:    { label: "Monitoring",    dot: "bg-purple-500", pill: "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-500/10 dark:text-purple-400 dark:ring-purple-500/20" },
   resolved:      { label: "Resolved",      dot: "bg-green-500", pill: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20" },
};

const SEVERITY_COLORS = {
   critical: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20",
   high:     "bg-orange-50 text-orange-700 ring-orange-600/20 dark:bg-orange-500/10 dark:text-orange-400 dark:ring-orange-500/20",
   medium:   "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
   low:      "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20",
};

const TIMELINE = [
   { time: "10:14:00", status: "reported",      message: "Incident detected: latency spike above threshold" },
   { time: "10:15:00", status: "investigating",  message: "Investigation started by on-call engineer" },
   { time: "10:18:00", status: "identified",     message: "Root cause identified: Database connection pool exhaustion" },
   { time: "10:20:00", status: "investigating",  message: "Applied temporary mitigation: request throttling" },
];

export default function IncidentDetailsModal({ isOpen, onClose, incident, onDelete, onAddUpdate }) {
   // Close on Escape key
   useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
   }, [isOpen, onClose]);

   if (!isOpen || !incident) return null;

   const statusObj = INCIDENT_STATUS[incident.status];
   const severityColor = SEVERITY_COLORS[incident.severity];
   const isActive = ["investigating", "identified", "monitoring"].includes(incident.status);

   const handleDelete = () => {
      if (window.confirm(`Are you sure you want to delete the incident "${incident.title}"? This action cannot be undone.`)) {
         onDelete(incident.key);
      }
   };

   return (
      <div
         className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 backdrop-blur-xs p-4"
         onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
         <div className="w-full max-w-2xl rounded-xl bg-white shadow-lg ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 p-6 pb-0">
               <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">{incident.title}</h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{incident.monitor}</p>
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

            <div className="p-6 pt-4">
               {/* Status and severity */}
               <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${statusObj.pill}`}>
                     <span aria-hidden="true" className={`size-1.5 rounded-full ${statusObj.dot}`}></span>
                     {statusObj.label}
                  </span>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${severityColor}`}>
                     {incident.severity}
                  </span>
               </div>

               {/* Details grid */}
               <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800">
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Start Time</p>
                     <p className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{incident.startTime}</p>
                  </div>
                  <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800">
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Duration</p>
                     <p className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{incident.duration}</p>
                  </div>
                  <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800">
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Affected Systems</p>
                     <p className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{incident.affectedSystems} monitor</p>
                  </div>
                  <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800">
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Updates</p>
                     <p className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{incident.updates} timeline entries</p>
                  </div>
                  {incident.resolvedTime && (
                     <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800 sm:col-span-2">
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Resolved At</p>
                        <p className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{incident.resolvedTime}</p>
                     </div>
                  )}
               </div>

               {/* Impact */}
               <div className="mt-6 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                  <p className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Impact</p>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{incident.impact}</p>
               </div>

               {/* Timeline */}
               <div className="mt-6">
                  <p className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Incident Timeline</p>
                  <div className="mt-3 space-y-3">
                     {TIMELINE.map((entry, i) => (
                        <div key={i} className="flex gap-3">
                           <div className="mt-1.5 flex shrink-0 flex-col items-center">
                              <div className="size-2 rounded-full bg-neutral-400 dark:bg-neutral-600"></div>
                              {i < TIMELINE.length - 1 && (
                                 <div className="mt-1 w-px flex-1 bg-neutral-200 dark:bg-neutral-800" style={{ minHeight: "16px" }}></div>
                              )}
                           </div>
                           <div className="min-w-0 flex-1 pb-3">
                              <p className="text-xs font-medium text-neutral-950 dark:text-neutral-50">{entry.time}</p>
                              <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">{entry.message}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Footer */}
               <div className="mt-6 space-y-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                  <div className="flex gap-2">
                     {isActive && (
                        <button
                           onClick={onAddUpdate}
                           className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                           <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                           Add Update
                        </button>
                     )}
                     <button
                        onClick={onClose}
                        className={`${isActive ? "" : "flex-1 "}inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800`}
                     >
                        Close
                     </button>
                  </div>
                  <button
                     onClick={handleDelete}
                     className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-colors duration-150 hover:bg-red-100 dark:border-red-700 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                  >
                     Delete Incident
                  </button>
               </div>
            </div>
         </div>
      </div>
   );
}
