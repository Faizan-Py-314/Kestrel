import { useState } from "react";
import IncidentDetailsModal from "../components/IncidentDetailsModal";
import AddUpdateModal from "../components/AddUpdateModal";

const INCIDENT_STATUS = {
   investigating: { label: "Investigating", dot: "bg-amber-500", pill: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20" },
   identified:    { label: "Identified",    dot: "bg-blue-500",  pill: "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20" },
   monitoring:    { label: "Monitoring",    dot: "bg-purple-500", pill: "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-500/10 dark:text-purple-400 dark:ring-purple-500/20" },
   resolved:      { label: "Resolved",      dot: "bg-green-500", pill: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20" },
};

const INCIDENTS = [
   {
      key: "inc-2026-1130-001",
      title: "Payments Gateway Degradation",
      monitor: "Payments Gateway",
      status: "investigating",
      severity: "critical",
      startTime: "2026-11-30 10:14:00",
      duration: "16 minutes",
      affectedSystems: 1,
      impact: "Users experiencing slow payment processing",
      updates: 3,
   },
   {
      key: "inc-2026-1130-002",
      title: "Auth Service Intermittent Timeouts",
      monitor: "Auth Service",
      status: "identified",
      severity: "high",
      startTime: "2026-11-30 09:45:00",
      duration: "31 minutes",
      affectedSystems: 1,
      impact: "Login failures for ~5% of users",
      updates: 5,
   },
   {
      key: "inc-2026-1130-003",
      title: "Background Workers Queue Backlog",
      monitor: "Background Workers",
      status: "monitoring",
      severity: "medium",
      startTime: "2026-11-30 08:20:00",
      duration: "2 hours 10 min",
      affectedSystems: 1,
      impact: "Email delivery delayed by ~30 minutes",
      updates: 7,
   },
   {
      key: "inc-2026-1129-001",
      title: "CDN Cache Invalidation Issue",
      monitor: "CDN Edge",
      status: "resolved",
      severity: "low",
      startTime: "2026-11-29 22:30:00",
      resolvedTime: "2026-11-29 22:58:00",
      duration: "28 minutes",
      affectedSystems: 1,
      impact: "Stale content served to ~2% of users",
      updates: 4,
   },
   {
      key: "inc-2026-1129-002",
      title: "Search Service Database Connection Pool Exhausted",
      monitor: "Search Service",
      status: "resolved",
      severity: "critical",
      startTime: "2026-11-29 15:12:00",
      resolvedTime: "2026-11-29 15:34:00",
      duration: "22 minutes",
      affectedSystems: 1,
      impact: "Search functionality completely unavailable",
      updates: 8,
   },
   {
      key: "inc-2026-1128-001",
      title: "Database Read Replica Lag",
      monitor: "DB Read Replica",
      status: "resolved",
      severity: "medium",
      startTime: "2026-11-28 19:40:00",
      resolvedTime: "2026-11-28 19:52:00",
      duration: "12 minutes",
      affectedSystems: 1,
      impact: "Analytics queries returned stale data",
      updates: 2,
   },
];

const SEVERITY_COLORS = {
   critical: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20",
   high:     "bg-orange-50 text-orange-700 ring-orange-600/20 dark:bg-orange-500/10 dark:text-orange-400 dark:ring-orange-500/20",
   medium:   "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
   low:      "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20",
};

function IncidentCard({ incident, expanded, onToggle, onViewDetails, onAddUpdate }) {
   const statusObj = INCIDENT_STATUS[incident.status];
   const severityColor = SEVERITY_COLORS[incident.severity];
   const isActive = ["investigating", "identified", "monitoring"].includes(incident.status);

   const handleToggle = () => {
      if (expanded === incident.key) {
         onToggle(null);
      } else {
         onToggle(incident.key);
      }
   };

   return (
      <div className="rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800 overflow-hidden">
         {/* Header */}
         <button
            onClick={handleToggle}
            className="w-full px-5 py-4 text-left transition-colors duration-150 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
         >
            <div className="flex items-start justify-between gap-3">
               <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                     <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">{incident.title}</h3>
                     {isActive && (
                        <span aria-hidden="true" className="relative inline-flex size-2">
                           <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none"></span>
                           <span className="relative size-2 rounded-full bg-red-500"></span>
                        </span>
                     )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                     <span className="text-neutral-600 dark:text-neutral-400">{incident.monitor}</span>
                     <span className="text-neutral-500 dark:text-neutral-500">·</span>
                     <span className="text-neutral-600 dark:text-neutral-400">{incident.startTime}</span>
                  </div>
               </div>
               <div className="flex shrink-0 items-center gap-2">
                  <div className="flex flex-col items-end gap-1.5">
                     <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${statusObj.pill}`}>
                        <span aria-hidden="true" className={`size-1.5 rounded-full ${statusObj.dot}`}></span>
                        {statusObj.label}
                     </span>
                     <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${severityColor}`}>
                        {incident.severity}
                     </span>
                  </div>
                  <svg
                     className={`size-5 shrink-0 text-neutral-400 transition-transform duration-200 dark:text-neutral-500 ${expanded === incident.key ? "rotate-180" : ""}`}
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="1.75"
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     aria-hidden="true"
                  >
                     <path d="m6 9 6 6 6-6" />
                  </svg>
               </div>
            </div>
         </button>

         {/* Details (expanded) */}
         {expanded === incident.key && (
            <div className="border-t border-neutral-200 bg-neutral-50 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-800/50">
               <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Duration</p>
                     <p className="mt-1 text-sm font-medium text-neutral-950 dark:text-neutral-50">{incident.duration}</p>
                  </div>
                  <div>
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Affected Systems</p>
                     <p className="mt-1 text-sm font-medium text-neutral-950 dark:text-neutral-50">{incident.affectedSystems} monitor</p>
                  </div>
                  <div className="sm:col-span-2">
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Impact</p>
                     <p className="mt-1 text-sm text-neutral-950 dark:text-neutral-50">{incident.impact}</p>
                  </div>
                  <div>
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">Updates</p>
                     <p className="mt-1 text-sm font-medium text-neutral-950 dark:text-neutral-50">{incident.updates} timeline entries</p>
                  </div>
                  {incident.resolvedTime && (
                     <div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Resolved</p>
                        <p className="mt-1 text-sm font-medium text-neutral-950 dark:text-neutral-50">{incident.resolvedTime}</p>
                     </div>
                  )}
               </div>
               <div className="mt-4 flex gap-2">
                  <button
                     onClick={() => onViewDetails(incident)}
                     className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
                  >
                     <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19H4v-3L16.5 3.5z" /></svg>
                     View Details
                  </button>
                  {isActive && (
                     <button
                        onClick={() => onAddUpdate(incident)}
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
                     >
                        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                        Add Update
                     </button>
                  )}
               </div>
            </div>
         )}
      </div>
   );
}

export default function Incidents() {
   const [expanded, setExpanded] = useState(null);
   const [filter, setFilter] = useState("all");

   // Modal state
   const [selectedIncident, setSelectedIncident] = useState(null);
   const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
   const [isAddUpdateModalOpen, setIsAddUpdateModalOpen] = useState(false);

   const activeIncidents = INCIDENTS.filter((inc) => ["investigating", "identified", "monitoring"].includes(inc.status));
   const resolvedIncidents = INCIDENTS.filter((inc) => inc.status === "resolved");

   const filteredIncidents =
      filter === "all" ? INCIDENTS : filter === "active" ? activeIncidents : resolvedIncidents;

   const handleViewDetails = (incident) => {
      setSelectedIncident(incident);
      setIsDetailsModalOpen(true);
   };

   const handleAddUpdate = (incident) => {
      setSelectedIncident(incident);
      setIsAddUpdateModalOpen(true);
   };

   const handleSaveUpdate = (updateData) => {
      console.log("Update saved:", updateData, "for incident:", selectedIncident?.key);
      setIsAddUpdateModalOpen(false);
      // TODO: Call API to save update
   };

   const handleDeleteIncident = (incidentKey) => {
      console.log("Delete incident:", incidentKey);
      setIsDetailsModalOpen(false);
      // TODO: Call API to delete incident
   };

   return (
      <div className="px-4 py-12 md:px-8 md:py-16 bg-[#0A0A0A]">
         <div className="mx-auto max-w-5xl">

            {/* Page header */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
               <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                     <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M3.44 19h17.12a1 1 0 0 0 .88-1.47L13.88 3.47a2 2 0 0 0-3.76 0L2.56 17.53A1 1 0 0 0 3.44 19z" /></svg>
                  </span>
                  <div className="min-w-0">
                     <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h1 id="incidents-title" className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Incidents</h1>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-red-700 ring-1 ring-red-600/20 ring-inset dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20">
                           <span aria-hidden="true" className="size-1.5 rounded-full bg-red-500"></span>
                           {activeIncidents.length} active
                        </span>
                     </div>
                     <p className="mt-1 text-[13px] text-neutral-600 dark:text-neutral-400">{INCIDENTS.length} total · {resolvedIncidents.length} resolved</p>
                  </div>
               </div>
            </div>

            {/* Summary stats */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Active Incidents</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{activeIncidents.length}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">{activeIncidents.length === 1 ? "1 currently ongoing" : `${activeIncidents.length} currently ongoing`}</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Total (30d)</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{INCIDENTS.length}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">Average {((INCIDENTS.length / 30) * 24).toFixed(1)} per day</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">MTTR (Mean Time to Resolve)</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">18<span className="text-sm font-medium text-neutral-600 dark:text-neutral-400"> min</span></p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">Average across resolved</p>
               </div>
            </div>

            {/* Filter tabs */}
            <div className="mt-6 flex gap-2 border-b border-neutral-200 dark:border-neutral-800">
               {["all", "active", "resolved"].map((f) => (
                  <button
                     key={f}
                     onClick={() => setFilter(f)}
                     className={`px-3 py-3 text-sm font-medium transition-colors duration-150 capitalize ${
                        filter === f
                           ? "border-b-2 border-zinc-950 text-zinc-950 dark:border-zinc-50 dark:text-zinc-50"
                           : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-50"
                     }`}
                  >
                     {f === "all" ? "All incidents" : f === "active" ? "Active" : "Resolved"}
                     {f === "active" && ` (${activeIncidents.length})`}
                     {f === "resolved" && ` (${resolvedIncidents.length})`}
                  </button>
               ))}
            </div>

            {/* Incidents list */}
            <div className="mt-6 space-y-3">
               {filteredIncidents.length > 0 ? (
                  filteredIncidents.map((incident) => (
                     <IncidentCard
                        key={incident.key}
                        incident={incident}
                        expanded={expanded}
                        onToggle={setExpanded}
                        onViewDetails={handleViewDetails}
                        onAddUpdate={handleAddUpdate}
                     />
                  ))
               ) : (
                  <div className="rounded-xl border-2 border-dashed border-neutral-200 p-8 text-center dark:border-neutral-800">
                     <svg className="mx-auto size-10 text-neutral-400 dark:text-neutral-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" /></svg>
                     <h3 className="mt-2 text-sm font-medium text-neutral-950 dark:text-neutral-50">No incidents</h3>
                     <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">Great! Everything is running smoothly.</p>
                  </div>
               )}
            </div>

            {/* Modals */}
            <IncidentDetailsModal
               isOpen={isDetailsModalOpen}
               onClose={() => setIsDetailsModalOpen(false)}
               incident={selectedIncident}
               onDelete={handleDeleteIncident}
               onAddUpdate={() => {
                  setIsDetailsModalOpen(false);
                  setIsAddUpdateModalOpen(true);
               }}
            />
            <AddUpdateModal
               isOpen={isAddUpdateModalOpen}
               onClose={() => setIsAddUpdateModalOpen(false)}
               onSave={handleSaveUpdate}
               incidentTitle={selectedIncident?.title}
            />

         </div>
      </div>
   );
}
