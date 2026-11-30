import { useState } from "react";
import MonitorsTable from "../components/MonitorsTable";
import Search from "../components/Search";
import NewMonitorModal from "../components/NewMonitorModal";

export default function Monitors() {
   const [isNewMonitorOpen, setIsNewMonitorOpen] = useState(false);

   const handleNewMonitor = (formData) => {
      console.log("New monitor created:", formData);
      setIsNewMonitorOpen(false);
      // TODO: Call API to create monitor
   };

   return (
      <section aria-labelledby="monitors-title" className=" px-4 py-12 md:px-8 md:py-16 bg-[#0A0A0A]">
         <div className="mx-auto max-w-5xl">

            {/* Page header */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
               <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                     <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></svg>
                  </span>
                  <div className="min-w-0">
                     <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h2 id="monitors-title" className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Monitors</h2>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-green-700 ring-1 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20">
                           <span aria-hidden="true" className="size-1.5 rounded-full bg-green-500"></span>8 of 10 up
                        </span>
                     </div>
                     <p className="mt-1 text-[13px] text-neutral-600 dark:text-neutral-400">Checked every 1 minute · Last run just now</p>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setIsNewMonitorOpen(true)} className="inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-3.5 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50">
                     <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                     New monitor
                  </button>
               </div>
            </div>

            {/* Summary stats */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Overall uptime (30d)</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">97.4%</p>
                  <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
                     <div className="h-full w-[97.4%] rounded-full bg-green-500"></div>
                  </div>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Incidents (30d)</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">6<span className="text-sm font-medium text-neutral-600 dark:text-neutral-400"> total</span></p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">2 currently active</p>
               </div>
               <div className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-800">
                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Avg. response time</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">284<span className="text-sm font-medium text-neutral-600 dark:text-neutral-400"> ms</span></p>
                  <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">Across all endpoints</p>
               </div>
            </div>

            <Search/>
            <MonitorsTable/>

            <NewMonitorModal isOpen={isNewMonitorOpen} onClose={() => setIsNewMonitorOpen(false)} onSave={handleNewMonitor} />
         </div>
      </section>
   );
}
