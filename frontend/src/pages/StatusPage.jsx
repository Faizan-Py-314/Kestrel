const STATUS_COMPONENTS = [
   {
      key: "api-prod",
      name: "Production API",
      status: "operational",
      uptime: 99.98,
      description: "Core API services",
      lastIncident: "2026-11-29 15:34:00",
   },
   {
      key: "web-prod",
      name: "Web App",
      status: "operational",
      uptime: 99.91,
      description: "Web application frontend",
      lastIncident: "2026-11-28 09:12:00",
   },
   {
      key: "auth",
      name: "Authentication",
      status: "degraded",
      uptime: 97.40,
      description: "User login and session management",
      lastIncident: "2026-11-30 09:45:00",
   },
   {
      key: "payments",
      name: "Payments",
      status: "down",
      uptime: 81.20,
      description: "Payment processing gateway",
      lastIncident: "2026-11-30 10:14:00",
   },
   {
      key: "cdn",
      name: "CDN & Storage",
      status: "operational",
      uptime: 100,
      description: "Content delivery and file storage",
      lastIncident: "2026-11-29 22:58:00",
   },
   {
      key: "db",
      name: "Database",
      status: "operational",
      uptime: 99.80,
      description: "Primary and replica databases",
      lastIncident: "2026-11-28 19:52:00",
   },
   {
      key: "search",
      name: "Search Service",
      status: "down",
      uptime: 73.60,
      description: "Full-text search infrastructure",
      lastIncident: "2026-11-29 15:34:00",
   },
   {
      key: "email",
      name: "Email Services",
      status: "operational",
      uptime: 99.50,
      description: "Email delivery and notifications",
      lastIncident: "2026-11-27 14:20:00",
   },
];

const INCIDENT_HISTORY = [
   { date: "2026-11-30", incidents: 2, resolved: 0 },
   { date: "2026-11-29", incidents: 2, resolved: 2 },
   { date: "2026-11-28", incidents: 1, resolved: 1 },
   { date: "2026-11-27", incidents: 0, resolved: 0 },
   { date: "2026-11-26", incidents: 1, resolved: 1 },
   { date: "2026-11-25", incidents: 0, resolved: 0 },
   { date: "2026-11-24", incidents: 1, resolved: 1 },
];

const STATUS_CONFIG = {
   operational: {
      label: "Operational",
      dot: "bg-green-500",
      pill: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20",
   },
   degraded: {
      label: "Degraded Performance",
      dot: "bg-amber-500",
      pill: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
   },
   down: {
      label: "Down",
      dot: "bg-red-500",
      pill: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20",
   },
};

function StatusIndicator({ status }) {
   const config = STATUS_CONFIG[status];
   return (
      <div className="flex items-center gap-2">
         <span aria-hidden="true" className={`size-2.5 rounded-full ${config.dot}`}></span>
         <span className="text-sm font-medium text-neutral-950 dark:text-neutral-50">{config.label}</span>
      </div>
   );
}

export default function StatusPage() {
   const operationalCount = STATUS_COMPONENTS.filter((c) => c.status === "operational").length;
   const degradedCount = STATUS_COMPONENTS.filter((c) => c.status === "degraded").length;
   const downCount = STATUS_COMPONENTS.filter((c) => c.status === "down").length;

   return (
      <div className="px-4 py-12 md:px-8 md:py-16 bg-[#0A0A0A]">
         <div className="mx-auto max-w-5xl">

            {/* Page header */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
               <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                     <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 9h1" /><path d="M14 9h1" /><path d="M9 13a4 4 0 0 0 6 0" /></svg>
                  </span>
                  <div className="min-w-0">
                     <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h1 id="status-title" className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">System Status</h1>
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset ${
                           downCount > 0
                              ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20"
                              : degradedCount > 0
                              ? "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20"
                              : "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20"
                        }`}>
                           <span aria-hidden="true" className={`size-1.5 rounded-full ${
                              downCount > 0 ? "bg-red-500" : degradedCount > 0 ? "bg-amber-500" : "bg-green-500"
                           }`}></span>
                           {downCount > 0 ? "Issues detected" : degradedCount > 0 ? "Partial outage" : "All systems operational"}
                        </span>
                     </div>
                     <p className="mt-1 text-[13px] text-neutral-600 dark:text-neutral-400">Last updated just now · Next check in 1 minute</p>
                  </div>
               </div>
            </div>

            {/* Summary stats */}
            <div className="mt-6 grid gap-4 sm:grid-cols-4">
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Operational</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{operationalCount}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">of {STATUS_COMPONENTS.length} services</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Degraded</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{degradedCount}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">experiencing issues</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Down</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{downCount}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">offline</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Uptime (30d)</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">98.6%</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">platform average</p>
               </div>
            </div>

            {/* Components */}
            <div className="mt-8">
               <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Components</h2>
               <div className="mt-4 space-y-3">
                  {STATUS_COMPONENTS.map((component) => {
                     const config = STATUS_CONFIG[component.status];
                     return (
                        <div key={component.key} className="rounded-xl bg-white p-4 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                           <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                              <div className="min-w-0 flex-1">
                                 <h3 className="font-medium text-neutral-950 dark:text-neutral-50">{component.name}</h3>
                                 <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">{component.description}</p>
                              </div>
                              <div className="flex flex-shrink-0 items-center gap-3">
                                 <div className="text-right">
                                    <div className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${config.pill}`}>
                                       <span aria-hidden="true" className={`size-1.5 rounded-full ${config.dot}`}></span>
                                       {config.label}
                                    </div>
                                    <p className="mt-1.5 text-xs text-neutral-600 dark:text-neutral-400">Last incident: {component.lastIncident}</p>
                                 </div>
                              </div>
                           </div>
                           <div className="mt-3 flex items-center gap-2">
                              <div className="h-1 flex-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
                                 <div
                                    className={`h-full ${
                                       component.status === "operational"
                                          ? "bg-green-500"
                                          : component.status === "degraded"
                                          ? "bg-amber-500"
                                          : "bg-red-500"
                                    }`}
                                    style={{ width: `${component.uptime}%` }}
                                 ></div>
                              </div>
                              <span className="text-xs font-medium text-neutral-600 tabular-nums dark:text-neutral-400">{component.uptime.toFixed(2)}%</span>
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>

            {/* Incident history chart */}
            <div className="mt-8 rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
               <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Incident History (7 days)</h2>
               <div className="mt-4 flex items-end justify-between gap-1 h-32">
                  {INCIDENT_HISTORY.map((day, i) => {
                     const maxIncidents = Math.max(...INCIDENT_HISTORY.map((d) => d.incidents), 1);
                     const height = (day.incidents / maxIncidents) * 100;
                     return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                           <div
                              className="w-full rounded-t-lg bg-blue-500 dark:bg-blue-600 transition-all duration-150 hover:opacity-80"
                              style={{ height: `${Math.max(height, 5)}%` }}
                              title={`${day.incidents} incident${day.incidents !== 1 ? "s" : ""}`}
                           ></div>
                           <span className="text-xs text-neutral-600 dark:text-neutral-400">{day.date.slice(-2)}</span>
                        </div>
                     );
                  })}
               </div>
               <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                  <span className="font-medium text-neutral-950 dark:text-neutral-50">7-day summary:</span> {INCIDENT_HISTORY.reduce((sum, d) => sum + d.incidents, 0)} total incidents, all resolved
               </p>
            </div>

         </div>
      </div>
   );
}
