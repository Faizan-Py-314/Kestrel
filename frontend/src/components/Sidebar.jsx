import { useEffect, useRef, useState } from "react";
import {Link} from 'react-router-dom'

export default function CollapsibleIconSidebar() {
   // The drawer (below lg), the icon rail (from lg), and Escape's quiet tooltips.
   const [open, setOpen] = useState(false);
   const [collapsed, setCollapsed] = useState(false);
   const [quiet, setQuiet] = useState(false);
   const sideRef = useRef(null);
   const openerRef = useRef(null);
   const closeRef = useRef(null);
   const opened = useRef(false);
   const hovered = useRef(null);
   const quietRow = useRef(null);

   // Below lg the same sidebar is a drawer behind the menu button. Open, it is a modal dialog:
   // focus moves in and stays, the page behind doesn't scroll, and closing returns focus.
   useEffect(() => {
      document.documentElement.classList.toggle("overflow-hidden", open);
      if (open) closeRef.current?.focus();
      else if (opened.current) openerRef.current?.focus();
      opened.current = open || opened.current;
      if (!open) return undefined;
      // From lg the sidebar is a column again, so an open drawer closes.
      const wide = window.matchMedia("(min-width: 64rem)");
      const onWide = () => {
         if (wide.matches) setOpen(false);
      };
      wide.addEventListener("change", onWide);
      return () => {
         wide.removeEventListener("change", onWide);
         document.documentElement.classList.remove("overflow-hidden");
      };
   }, [open]);

   // From lg the sidebar collapses to an icon rail and back. Collapsed, each label becomes a
   // tooltip beside its icon (still the link's name), and the current page stays raised.
   const toggleRail = () => {
      setCollapsed(!collapsed);
      setQuiet(false);
   };
   // Escape hides a rail tooltip without moving the pointer or focus; the next row shows its own.
   const onOver = (event) => {
      hovered.current = event.target.closest("a, button");
      if (quietRow.current && hovered.current !== quietRow.current) setQuiet(false);
   };
   const onFocus = (event) => {
      if (quietRow.current && event.target !== quietRow.current) setQuiet(false);
   };

   const onKeyDown = (event) => {
      if (!open) {
         if (event.key === "Escape" && collapsed) {
            quietRow.current = sideRef.current.contains(document.activeElement) ? document.activeElement : hovered.current;
            setQuiet(true);
         }
         return;
      }
      if (event.key === "Escape") {
         event.preventDefault();
         setOpen(false);
      } else if (event.key === "Tab") {
         // Tab and Shift+Tab go round the drawer.
         const items = [...sideRef.current.querySelectorAll("a[href], button:not([disabled])")].filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
         const first = items[0];
         const last = items[items.length - 1];
         if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
         } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
         }
      }
   };
   const dialog = open ? { role: "dialog", "aria-modal": "true", "aria-label": "Menu" } : {};

   return (
      <div id="sb-collapse" onKeyDown={onKeyDown} className="flex min-h-dvh bg-neutral-100 dark:bg-neutral-950 border border-r-gray-700">
         <div ref={sideRef} id="sb-collapse-side" data-open={open ? "" : undefined} data-collapsed={collapsed ? "" : undefined} data-quiet={quiet ? "" : undefined} onMouseOver={onOver} onFocus={onFocus} {...dialog} className="group/sb flex-col transition-transform duration-300 ease-out motion-reduce:transition-none max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:hidden max-lg:w-72 max-lg:bg-neutral-100 max-lg:shadow-2xl max-lg:ring-1 max-lg:ring-neutral-950/10 max-lg:data-open:flex lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:transition-[width] lg:duration-200 lg:data-collapsed:w-15 lg:motion-reduce:transition-none dark:max-lg:bg-neutral-950 dark:max-lg:ring-neutral-800 max-lg:starting:-translate-x-full">
            <div className="flex items-center gap-1 px-3 pt-3">
               <Link to="/" aria-label="Kestrel Analytics" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-2 text-left transition-colors duration-150 hover:bg-neutral-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-expanded:bg-neutral-950/5 motion-reduce:transition-none lg:group-data-collapsed/sb:p-0.5 dark:hover:bg-neutral-900 dark:focus-visible:outline-zinc-50 dark:aria-expanded:bg-neutral-900"><span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-950"><svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h.01" /><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /><path d="m20 7 2 .5-2 .5" /><path d="M10 18v3" /><path d="M14 17.75V21" /><path d="M7 18a6 6 0 0 0 3.84-10.61" /></svg></span><span className="min-w-0 flex-1 lg:group-data-collapsed/sb:hidden"><span className="block truncate text-sm font-semibold text-neutral-950 dark:text-neutral-50">Kestrel Analytics</span></span></Link>
               <button ref={closeRef} type="button" id="sb-collapse-close" onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none lg:hidden dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
            </div>
            <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-3 lg:group-data-collapsed/sb:overflow-visible">
               <div>
                  <p id="sb-collapse-analyze" className="px-2.5 pb-1.5 text-xs font-medium text-neutral-600 lg:group-data-collapsed/sb:sr-only dark:text-neutral-400">Analyze</p>
                  <ul aria-labelledby="sb-collapse-analyze" className="flex flex-col gap-0.5">
                     <li><Link to="/" aria-current="page" className="group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg><span className="truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Monitors</span></Link></li>
                     <li><a href="#" className="group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></svg><span className="truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Realtime</span></a></li>
                     <li><a href="#" className="group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /></svg><span className="truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Funnels</span></a></li>
                  </ul>
               </div>
               <div>
                  <p id="sb-collapse-manage" className="px-2.5 pb-1.5 text-xs font-medium text-neutral-600 lg:group-data-collapsed/sb:sr-only dark:text-neutral-400">Manage</p>
                  <ul aria-labelledby="sb-collapse-manage" className="flex flex-col gap-0.5">
                     <li><a href="#" className="group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg><span className="truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Alerts</span><span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1.5 text-xs font-medium text-white tabular-nums lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-0 lg:group-data-collapsed/sb:right-0 lg:group-data-collapsed/sb:h-4 lg:group-data-collapsed/sb:min-w-4 lg:group-data-collapsed/sb:px-1 lg:group-data-collapsed/sb:text-[10px] lg:group-data-collapsed/sb:ring-2 lg:group-data-collapsed/sb:ring-neutral-100 dark:bg-zinc-50 dark:text-zinc-950 dark:lg:group-data-collapsed/sb:ring-neutral-950">2<span className="sr-only"> unread</span></span></a></li>
                  </ul>
               </div>
               <ul className="mt-auto flex flex-col gap-0.5">
                  <li><a href="#" className="group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" /></svg><span className="truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Settings</span></a></li>
                  <li><button type="button" id="sb-collapse-toggle" onClick={toggleRail} aria-expanded={collapsed ? "false" : "true"} aria-controls="sb-collapse-side" className="group/row relative flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none max-lg:hidden lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800"><svg className="size-4 shrink-0 lg:group-data-collapsed/sb:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m16 15-3-3 3-3" /></svg><svg className="hidden size-4 shrink-0 lg:group-data-collapsed/sb:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m14 9 3 3-3 3" /></svg><span className="lg:group-data-collapsed/sb:hidden">Collapse sidebar</span><span className="hidden truncate lg:group-data-collapsed/sb:pointer-events-none lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-1/2 lg:group-data-collapsed/sb:left-full lg:group-data-collapsed/sb:z-30 lg:group-data-collapsed/sb:ml-3 lg:group-data-collapsed/sb:block lg:group-data-collapsed/sb:-translate-y-1/2 lg:group-data-collapsed/sb:rounded-md lg:group-data-collapsed/sb:bg-neutral-950 lg:group-data-collapsed/sb:px-2 lg:group-data-collapsed/sb:py-1 lg:group-data-collapsed/sb:text-xs lg:group-data-collapsed/sb:text-white lg:group-data-collapsed/sb:opacity-0 lg:group-data-collapsed/sb:shadow-lg lg:group-data-collapsed/sb:transition-opacity lg:group-data-collapsed/sb:group-hover/row:opacity-100 lg:group-data-collapsed/sb:group-focus-visible/row:opacity-100 lg:group-data-quiet/sb:scale-0 dark:lg:group-data-collapsed/sb:bg-neutral-50 dark:lg:group-data-collapsed/sb:text-neutral-950">Expand sidebar</span></button></li>
               </ul>
            </nav>
            <div className="flex px-3 pb-3">
               <a href="#" aria-label="Amara Okafor" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-2 text-left transition-colors duration-150 hover:bg-neutral-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-expanded:bg-neutral-950/5 motion-reduce:transition-none lg:group-data-collapsed/sb:p-0.5 dark:hover:bg-neutral-900 dark:focus-visible:outline-zinc-50 dark:aria-expanded:bg-neutral-900"><span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-medium text-neutral-950 ring-1 ring-neutral-950/10 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700">AO</span><span className="min-w-0 flex-1 lg:group-data-collapsed/sb:hidden"><span className="block truncate text-sm font-medium text-neutral-950 dark:text-neutral-50">Amara Okafor</span></span></a>
            </div>
         </div>
         <div id="sb-collapse-scrim" hidden={!open} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-xs lg:hidden"></div>
         
      </div>
   );
}