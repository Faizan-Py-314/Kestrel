import { useState, useEffect } from "react";

export default function EditMonitorModal({ isOpen, onClose, onSave, onDelete, monitor }) {
   const [formData, setFormData] = useState(
      monitor || { name: "", endpoint: "", method: "GET", frequency: "1", timeout: "10" }
   );

   // Sync form data when monitor prop changes (different row clicked)
   useEffect(() => {
      if (monitor) setFormData(monitor);
   }, [monitor]);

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
   };

   const handleDelete = () => {
      if (window.confirm(`Are you sure you want to delete "${monitor?.name}"? This action cannot be undone.`)) {
         onDelete(monitor.key);
      }
   };

   if (!isOpen) return null;

   return (
      <div
         className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 backdrop-blur-xs p-4"
         onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
         <div className="w-full max-w-md rounded-xl bg-white shadow-lg ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 pt-6">
               <div>
                  <h2 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">Edit Monitor</h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Update monitor settings</p>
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
                  <label htmlFor="em-name" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Monitor Name
                  </label>
                  <input
                     id="em-name"
                     name="name"
                     type="text"
                     value={formData.name}
                     onChange={handleChange}
                     required
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div>
                  <label htmlFor="em-endpoint" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Endpoint URL
                  </label>
                  <input
                     id="em-endpoint"
                     name="endpoint"
                     type="url"
                     value={formData.endpoint}
                     onChange={handleChange}
                     required
                     className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label htmlFor="em-method" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Method
                     </label>
                     <select
                        id="em-method"
                        name="method"
                        value={formData.method}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                     >
                        <option>GET</option>
                        <option>POST</option>
                        <option>HEAD</option>
                        <option>PUT</option>
                     </select>
                  </div>

                  <div>
                     <label htmlFor="em-frequency" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                        Check Every (min)
                     </label>
                     <input
                        id="em-frequency"
                        name="frequency"
                        type="number"
                        min="1"
                        max="60"
                        value={formData.frequency}
                        onChange={handleChange}
                        className="mt-1.5 block w-full rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-500 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-800 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50"
                     />
                  </div>
               </div>

               <div>
                  <label htmlFor="em-timeout" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                     Timeout (seconds)
                  </label>
                  <input
                     id="em-timeout"
                     name="timeout"
                     type="number"
                     min="1"
                     max="60"
                     value={formData.timeout}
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
                     Delete Monitor
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}
