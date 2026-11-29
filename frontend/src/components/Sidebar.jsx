import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
   {
      label: "Monitors",
      to: "/",
      icon: <><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></>,
   },
   {
      label: "Incidents",
      to: "/incidents",
      icon: <><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M3.44 19h17.12a1 1 0 0 0 .88-1.47L13.88 3.47a2 2 0 0 0-3.76 0L2.56 17.53A1 1 0 0 0 3.44 19z" /></>,
   },
   {
      label: "Status Page",
      to: "/status",
      icon: <><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 9h1" /><path d="M14 9h1" /><path d="M9 13a4 4 0 0 0 6 0" /></>,
   },
   {
      label: "Alerts",
      to: "/alerts",
      badge: 2,
      icon: <><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></>,
   },
];

const TOOLTIP = "pointer-events-none absolute top-1/2 left-full z-30 ml-3 -translate-y-1/2 rounded-md bg-neutral-950 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover/row:opacity-100 group-focus-visible/row:opacity-100 lg:group-data-collapsed/sb:block lg:group-data-quiet/sb:scale-0 dark:bg-neutral-50 dark:text-neutral-950";
const LINK_BASE = "group/row relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-[current=page]:bg-white aria-[current=page]:text-neutral-950 aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-neutral-950/5 motion-reduce:transition-none lg:h-8 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-[current=page]:bg-neutral-900 dark:aria-[current=page]:text-neutral-50 dark:aria-[current=page]:ring-neutral-800";
const LABEL_BASE = "truncate lg:group-data-collapsed/sb:hidden";

export default function CollapsibleIconSidebar() {
   const [open, setOpen] = useState(false);
   const [collapsed, setCollapsed] = useState(false);
   const [quiet, setQuiet] = useState(false);
   const sideRef = useRef(null);
   const closeRef = useRef(null);
   const opened = useRef(false);
   const hovered = useRef(null);
   const quietRow = useRef(null);
   const location = useLocation();

   useEffect(() => {
      document.documentElement.classList.toggle("overflow-hidden", open);
      if (open) closeRef.current?.focus();
      opened.current = open || opened.current;
      if (!open) return undefined;
      const wide = window.matchMedia("(min-width: 64rem)");
      const onWide = () => { if (wide.matches) setOpen(false); };
      wide.addEventListener("change", onWide);
      return () => {
         wide.removeEventListener("change", onWide);
         document.documentElement.classList.remove("overflow-hidden");
      };
   }, [open]);

   const toggleRail = () => { setCollapsed(!collapsed); setQuiet(false); };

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
         const items = [...sideRef.current.querySelectorAll("a[href], button:not([disabled])")].filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
         const first = items[0];
         const last = items[items.length - 1];
         if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
         else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
   };
   const dialog = open ? { role: "dialog", "aria-modal": "true", "aria-label": "Menu" } : {};

   return (
      <div id="sb-collapse" onKeyDown={onKeyDown} className="flex z-10 min-h-dvh bg-neutral-100 dark:bg-neutral-950 xl:border border-r-gray-800">
         <div ref={sideRef} id="sb-collapse-side" data-open={open ? "" : undefined} data-collapsed={collapsed ? "" : undefined} data-quiet={quiet ? "" : undefined} onMouseOver={onOver} onFocus={onFocus} {...dialog} className="group/sb flex-col transition-transform duration-300 ease-out motion-reduce:transition-none max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:hidden max-lg:w-72 max-lg:bg-neutral-100 max-lg:shadow-2xl max-lg:ring-1 max-lg:ring-neutral-950/10 max-lg:data-open:flex lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:transition-[width] lg:duration-200 lg:data-collapsed:w-15 lg:motion-reduce:transition-none dark:max-lg:bg-neutral-950 dark:max-lg:ring-neutral-800 max-lg:starting:-translate-x-full">

            {/* Brand */}
            <div className="flex items-center gap-1 px-3 pt-3">
               <Link to="/" aria-label="Kestrel" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-2 text-left transition-colors duration-150 hover:bg-neutral-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none lg:group-data-collapsed/sb:p-0.5 dark:hover:bg-neutral-900 dark:focus-visible:outline-zinc-50">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-950">
                     {/* Kestrel bird-like logo */}
                     <svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 7h.01" /><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /><path d="m20 7 2 .5-2 .5" /><path d="M10 18v3" /><path d="M14 17.75V21" /><path d="M7 18a6 6 0 0 0 3.84-10.61" />
                     </svg>
                  </span>
                  <span className="min-w-0 flex-1 lg:group-data-collapsed/sb:hidden">
                     <span className="block truncate text-sm font-semibold text-neutral-950 dark:text-neutral-50">Kestrel</span>
                  </span>
               </Link>
               <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none lg:hidden dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
               </button>
            </div>

            {/* Nav */}
            <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3 lg:group-data-collapsed/sb:overflow-visible">
               {NAV_ITEMS.map((item) => {
                  const active = location.pathname === item.to;
                  return (
                     <Link key={item.to} to={item.to} aria-current={active ? "page" : undefined} className={LINK_BASE}>
                        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                           {item.icon}
                        </svg>
                        <span className={LABEL_BASE}>{item.label}</span>
                        {/* Tooltip when collapsed */}
                        <span aria-hidden="true" className={`hidden ${TOOLTIP}`}>{item.label}</span>
                        {/* Badge */}
                        {item.badge && (
                           <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1.5 text-xs font-medium text-white tabular-nums lg:group-data-collapsed/sb:absolute lg:group-data-collapsed/sb:top-0 lg:group-data-collapsed/sb:right-0 lg:group-data-collapsed/sb:h-4 lg:group-data-collapsed/sb:min-w-4 lg:group-data-collapsed/sb:px-1 lg:group-data-collapsed/sb:text-[10px] lg:group-data-collapsed/sb:ring-2 lg:group-data-collapsed/sb:ring-neutral-100 dark:bg-zinc-50 dark:text-zinc-950 dark:lg:group-data-collapsed/sb:ring-neutral-950">
                              {item.badge}<span className="sr-only"> unread</span>
                           </span>
                        )}
                     </Link>
                  );
               })}
            </nav>

            {/* Bottom: Settings + collapse toggle */}
            <div className="p-3">
               <ul className="flex flex-col gap-0.5">
                  <li>
                     <Link to="/settings" aria-current={location.pathname === "/settings" ? "page" : undefined} className={LINK_BASE}>
                        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                           <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />
                        </svg>
                        <span className={LABEL_BASE}>Settings</span>
                        <span aria-hidden="true" className={`hidden ${TOOLTIP}`}>Settings</span>
                     </Link>
                  </li>
                  <li>
                     <button type="button" onClick={toggleRail} aria-expanded={!collapsed} aria-controls="sb-collapse-side" className={`${LINK_BASE} w-full max-lg:hidden`}>
                        {/* Collapse icon */}
                        <svg className="size-4 shrink-0 lg:group-data-collapsed/sb:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m16 15-3-3 3-3" /></svg>
                        {/* Expand icon */}
                        <svg className="hidden size-4 shrink-0 lg:group-data-collapsed/sb:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m14 9 3 3-3 3" /></svg>
                        <span className="lg:group-data-collapsed/sb:hidden">Collapse</span>
                        <span aria-hidden="true" className={`hidden ${TOOLTIP}`}>Expand</span>
                     </button>
                  </li>
               </ul>
            </div>

            {/* User */}
            <div className="flex px-3 pb-3">
               <a href="#" aria-label="User profile" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-2 text-left transition-colors duration-150 hover:bg-neutral-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none lg:group-data-collapsed/sb:p-0.5 dark:hover:bg-neutral-900 dark:focus-visible:outline-zinc-50">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-medium text-neutral-950 ring-1 ring-neutral-950/10 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700">FK</span>
                  <span className="min-w-0 flex-1 lg:group-data-collapsed/sb:hidden">
                     <span className="block truncate text-sm font-medium text-neutral-950 dark:text-neutral-50">Faizan Iqbal</span>
                  </span>
               </a>
            </div>

         </div>
         <div id="sb-collapse-scrim" hidden={!open} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-xs lg:hidden"></div>
      </div>
   );
}