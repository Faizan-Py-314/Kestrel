import { useState, useEffect } from "react";

const CHANNELS = [
   { key: "email", label: "Email" },
   { key: "slack", label: "Slack" },
   { key: "webhook", label: "Webhook" },
   { key: "sms", label: "SMS" },
];

const TRIGGERS = [
   { key: "down", label: "Service Down" },
   { key: "degraded", label: "Service Degraded" },
   { key: "latency", label: "High Latency" },
   { key: "sla", label: "SLA Breach" },
   { key: "resolved", label: "Issue Resolved" },
];

const MONITORS = [
   { key: "all", label: "All Monitors (Global)" },
   { key: "api-prod", label: "Production API" },
   { key: "web-prod", label: "Web App" },
   { key: "auth", label: "Auth Service" },
   { key: "payments", label: "Payments Gateway" },
   { key: "cdn", label: "CDN Edge" },
   { key: "db-replica", label: "DB Read Replica" },
   { key: "workers", label: "Background Workers" },
   { key: "smtp", label: "Email (SMTP)" },
   { key: "storage", label: "Object Storage" },
   { key: "search", label: "Search Service" },
];

export default function EditAlertModal({ isOpen, onClose, onSave, onDelete, alertObj }) {
   const [formData, setFormData] = useState(
      alertObj || { name: "", description: "", trigger: "down", monitor: "all", channels: [], cooldown: "5" }
   );

   useEffect(() => {
      if (alertObj) {
         setFormData({
            monitor: "all",
            ...alertObj,
         });
      }
   }, [alertObj]);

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

   const toggleChannel = (channelKey) => {
      setFormData((prev) => ({
         ...prev,
         channels: prev.channels.includes(channelKey)
            ? prev.channels.filter((c) => c !== channelKey)
            : [...prev.channels, channelKey],
      }));
   };

   const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.channels.length === 0) {
         alert("Please select at least one notification channel.");
         return;
      }
      onSave(formData);
   };

   const handleDelete = () => {
      if (window.confirm(`Are you sure you want to delete alert "${alertObj?.name}"? This action cannot be undone.`)) {
         onDelete(alertObj.key);
      }
   };

   if (!isOpen || !alertObj) return null;

   return (
      <div
         className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 backdrop-blur-xs p-4"
         onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
         <div className="w-full max-w-md rounded-xl bg-white shadow-lg ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 pt-6">
               <div>
                  <h2 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">Edit Alert Rule</h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Update alert notification rule</p>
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
                  <label htmlFor="ea-name" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Alert Name
                  </label>
                  <input
                     id="ea-name"
                     name="name"
                     type="text"
                     value={formData.name}
                     onChange={handleChange}
                     required
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div>
                  <label htmlFor="ea-desc" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Description
                  </label>
                  <textarea
                     id="ea-desc"
                     name="description"
                     value={formData.description}
                     onChange={handleChange}
                     rows="2"
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 resize-none"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label htmlFor="ea-monitor" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Target Monitor
                     </label>
                     <select
                        id="ea-monitor"
                        name="monitor"
                        value={formData.monitor || "all"}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                     >
                        {MONITORS.map((m) => (
                           <option key={m.key} value={m.key}>{m.label}</option>
                        ))}
                     </select>
                  </div>

                  <div>
                     <label htmlFor="ea-trigger" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Trigger Event
                     </label>
                     <select
                        id="ea-trigger"
                        name="trigger"
                        value={formData.trigger}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                     >
                        {TRIGGERS.map((t) => (
                           <option key={t.key} value={t.key}>{t.label}</option>
                        ))}
                     </select>
                  </div>
               </div>

               <div>
                  <label className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">Notification Channels</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                     {CHANNELS.map((ch) => (
                        <label key={ch.key} className="flex items-center gap-2 rounded-lg border border-neutral-200 p-2.5 dark:border-neutral-800 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                           <input
                              type="checkbox"
                              checked={formData.channels.includes(ch.key)}
                              onChange={() => toggleChannel(ch.key)}
                              className="size-4 rounded border-neutral-300 text-zinc-950 dark:border-neutral-600 dark:bg-neutral-800"
                           />
                           <span className="text-sm font-medium text-neutral-950 dark:text-neutral-50">{ch.label}</span>
                        </label>
                     ))}
                  </div>
               </div>

               <div>
                  <label htmlFor="ea-cooldown" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Cooldown (minutes)
                  </label>
                  <input
                     id="ea-cooldown"
                     name="cooldown"
                     type="text"
                     value={formData.cooldown}
                     onChange={handleChange}
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div className="space-y-2 pt-2">
                  <div className="flex gap-2">
                     <button
                        type="submit"
                        className="flex-1 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                     >
                        Save Changes
                     </button>
                     <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
                     >
                        Cancel
                     </button>
                  </div>
                  <button
                     type="button"
                     onClick={handleDelete}
                     className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-colors duration-150 hover:bg-red-100 dark:border-red-700 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                  >
                     Delete Alert Rule
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}
