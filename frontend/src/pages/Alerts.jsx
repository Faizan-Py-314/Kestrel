import { useState } from "react";
import NewAlertModal from "../components/NewAlertModal";
import EditAlertModal from "../components/EditAlertModal";

const ALERT_CHANNELS = [
   { key: "email", name: "Email", icon: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" },
   { key: "slack", name: "Slack", icon: "M14.5 10c0 .825-.67 1.5-1.5 1.5s-1.5-.675-1.5-1.5S12.17 8.5 13 8.5s1.5.675 1.5 1.5zm-4 0c0 .825-.67 1.5-1.5 1.5S7.5 10.825 7.5 10 8.17 8.5 9 8.5s1.5.675 1.5 1.5zm7 0c0 .825.67 1.5 1.5 1.5s1.5-.675 1.5-1.5-1.5-1.5-1.5-1.5-1.5.675-1.5 1.5z" },
   { key: "webhook", name: "Webhook", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" },
   { key: "sms", name: "SMS", icon: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" },
];

const INITIAL_ALERTS = [
   {
      key: "alert-001",
      name: "Critical Service Down",
      description: "Triggered when any critical service goes down",
      enabled: true,
      channels: ["email", "slack"],
      triggers: ["down"],
      cooldown: "5 minutes",
   },
   {
      key: "alert-002",
      name: "High Latency Detection",
      description: "Triggered when average latency exceeds 500ms",
      enabled: true,
      channels: ["email", "slack"],
      triggers: ["latency"],
      cooldown: "10 minutes",
   },
   {
      key: "alert-003",
      name: "Service Degradation",
      description: "Triggered when service becomes degraded",
      enabled: true,
      channels: ["email"],
      triggers: ["degraded"],
      cooldown: "15 minutes",
   },
   {
      key: "alert-004",
      name: "Uptime SLA Breach",
      description: "Triggered when monthly uptime falls below 95%",
      enabled: false,
      channels: ["email", "slack", "webhook"],
      triggers: ["sla"],
      cooldown: "1 hour",
   },
   {
      key: "alert-005",
      name: "Incident Resolved",
      description: "Triggered when an active incident is resolved",
      enabled: true,
      channels: ["slack"],
      triggers: ["resolved"],
      cooldown: "none",
   },
];

function AlertCard({ alert, onToggle, onEdit }) {
   const channelNames = ALERT_CHANNELS.filter((c) => alert.channels.includes(c.key)).map((c) => c.name).join(", ");

   return (
      <div className="rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
         <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
               <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-neutral-950 dark:text-neutral-50">{alert.name}</h3>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                     alert.enabled
                        ? "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20"
                        : "bg-neutral-100 text-neutral-700 ring-neutral-200/20 dark:bg-neutral-800 dark:text-neutral-400 dark:ring-neutral-700"
                  }`}>
                     {alert.enabled ? "Active" : "Inactive"}
                  </span>
               </div>
               <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{alert.description}</p>
               <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                  <span>
                     <span className="font-medium text-neutral-950 dark:text-neutral-50">Channels:</span> {channelNames || "None"}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-500">·</span>
                  <span>
                     <span className="font-medium text-neutral-950 dark:text-neutral-50">Cooldown:</span> {alert.cooldown}
                  </span>
               </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
               <button
                  onClick={() => onEdit(alert)}
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
               >
                  Edit
               </button>
               <button
                  onClick={() => onToggle(alert.key)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-150 cursor-pointer ${
                     alert.enabled
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-700 dark:hover:bg-neutral-600"
                  }`}
                  role="switch"
                  aria-checked={alert.enabled}
               >
                  <span
                     className={`inline-block size-4 transform rounded-full bg-white transition-transform duration-150 ${
                        alert.enabled ? "translate-x-6" : "translate-x-1"
                     }`}
                  ></span>
               </button>
            </div>
         </div>
      </div>
   );
}

export default function Alerts() {
   const [alerts, setAlerts] = useState(INITIAL_ALERTS);
   const [isNewAlertOpen, setIsNewAlertOpen] = useState(false);
   const [isEditAlertOpen, setIsEditAlertOpen] = useState(false);
   const [selectedAlert, setSelectedAlert] = useState(null);

   const enabledCount = alerts.filter((a) => a.enabled).length;

   const handleToggle = (key) => {
      setAlerts(alerts.map((a) => (a.key === key ? { ...a, enabled: !a.enabled } : a)));
   };

   const handleSaveNewAlert = (newAlertData) => {
      const newAlert = {
         key: `alert-${Date.now()}`,
         name: newAlertData.name,
         description: newAlertData.description,
         enabled: true,
         channels: newAlertData.channels,
         triggers: [newAlertData.trigger],
         cooldown: newAlertData.cooldown,
      };
      setAlerts([newAlert, ...alerts]);
      setIsNewAlertOpen(false);
   };

   const handleEditAlert = (alert) => {
      setSelectedAlert(alert);
      setIsEditAlertOpen(true);
   };

   const handleSaveEditedAlert = (updatedData) => {
      setAlerts(alerts.map((a) => (a.key === updatedData.key || a.key === selectedAlert.key ? { ...selectedAlert, ...updatedData } : a)));
      setIsEditAlertOpen(false);
      setSelectedAlert(null);
   };

   const handleDeleteAlert = (key) => {
      setAlerts(alerts.filter((a) => a.key !== key));
      setIsEditAlertOpen(false);
      setSelectedAlert(null);
   };

   return (
      <div className="px-4 py-12 md:px-8 md:py-16 bg-[#0A0A0A]">
         <div className="mx-auto max-w-5xl">

            {/* Page header */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
               <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                     <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>
                  </span>
                  <div className="min-w-0">
                     <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h1 id="alerts-title" className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Alerts</h1>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-green-700 ring-1 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20">
                           <span aria-hidden="true" className="size-1.5 rounded-full bg-green-500"></span>
                           {enabledCount} active
                        </span>
                     </div>
                     <p className="mt-1 text-[13px] text-neutral-600 dark:text-neutral-400">Configure notification rules and channels for incidents</p>
                  </div>
               </div>
            </div>

            {/* Summary stats */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Active Alerts</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{enabledCount}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">of {alerts.length} total</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Notification Channels</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">{ALERT_CHANNELS.length}</p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">Email, Slack, Webhook, SMS</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Last Alert</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">3<span className="text-sm font-medium text-neutral-600 dark:text-neutral-400"> min ago</span></p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">Service degradation</p>
               </div>
            </div>

            {/* Alert channels */}
            <div className="mt-8">
               <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Notification Channels</h2>
               <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {ALERT_CHANNELS.map((channel) => (
                     <div key={channel.key} className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="flex items-center gap-2">
                           <span className="flex size-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                 <path d={channel.icon} />
                              </svg>
                           </span>
                           <span className="font-medium text-neutral-950 dark:text-neutral-50">{channel.name}</span>
                        </div>
                        <button className="mt-3 w-full rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800">
                           Configure
                        </button>
                     </div>
                  ))}
               </div>
            </div>

            {/* Alert rules */}
            <div className="mt-8">
               <div className="flex items-center justify-between gap-4">
                  <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Alert Rules</h2>
                  <button
                     onClick={() => setIsNewAlertOpen(true)}
                     className="inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-3.5 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
                  >
                     <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                     New Alert
                  </button>
               </div>
               <div className="mt-4 space-y-3">
                  {alerts.map((alert) => (
                     <AlertCard key={alert.key} alert={alert} onToggle={handleToggle} onEdit={handleEditAlert} />
                  ))}
               </div>
            </div>

            {/* Modals */}
            <NewAlertModal
               isOpen={isNewAlertOpen}
               onClose={() => setIsNewAlertOpen(false)}
               onSave={handleSaveNewAlert}
            />
            <EditAlertModal
               isOpen={isEditAlertOpen}
               onClose={() => setIsEditAlertOpen(false)}
               onSave={handleSaveEditedAlert}
               onDelete={handleDeleteAlert}
               alertObj={selectedAlert}
            />

         </div>
      </div>
   );
}
