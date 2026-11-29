import { useEffect, useLayoutEffect, useRef, useState } from "react";


export default function Dropdown({title, items_list = []}) {
   const [menu, setMenu] = useState(null);
   const wrapRef = useRef(null);
   const buttonRef = useRef(null);
   const menuRef = useRef(null);

   // The menu button pattern: Enter, Space or Down open the menu on its first item, Up on its last.
   // Disabled items stay in the menu, and are announced, but the arrow keys skip them.
   const items = () => [...menuRef.current.querySelectorAll("[role^=menuitem]")].filter((item) => item.getAttribute("aria-disabled") !== "true");
   const close = (refocus) => {
      setMenu(null);
      if (refocus) buttonRef.current.focus();
   };

   // Opening: below the button when it fits, above it when there is more room there; lined up with
   // the button's right edge unless that would run off the left of the window. Then focus goes in.
   useLayoutEffect(() => {
      const el = menuRef.current;
      el.removeAttribute("data-side");
      el.removeAttribute("data-align");
      if (!menu) return;
      const box = buttonRef.current.getBoundingClientRect();
      const below = window.innerHeight - box.bottom;
      if (el.offsetHeight + 12 > below && box.top > below) el.setAttribute("data-side", "top");
      if (box.right - el.offsetWidth < 8) el.setAttribute("data-align", "start");
      const list = items();
      (menu === "last" ? list[list.length - 1] : list[0]).focus();
   }, [menu]);

   // A click anywhere else closes it.
   useEffect(() => {
      if (!menu) return undefined;
      const onClick = (event) => {
         if (!wrapRef.current.contains(event.target)) setMenu(null);
      };
      document.addEventListener("click", onClick);
      return () => document.removeEventListener("click", onClick);
   }, [menu]);

   const onButtonKey = (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      setMenu(event.key === "ArrowUp" ? "last" : "first");
   };
   const typed = useRef({ text: "", at: 0 });
   const onMenuKey = (event) => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[event.key];
      if (to !== undefined) {
         event.preventDefault();
         list[(to + list.length) % list.length].focus();
      } else if (event.key === "Escape") {
         event.preventDefault();
         close(true);
      } else if (event.key === "Tab") {
         close(true);
      } else if (event.key === " " && document.activeElement.tagName === "A") {
         event.preventDefault();
         document.activeElement.click();
      } else if (event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey) {
         const now = Date.now();
         typed.current = { text: now - typed.current.at > 500 ? event.key.toLowerCase() : typed.current.text + event.key.toLowerCase(), at: now };
         const text = typed.current.text;
         const from = text.length === 1 ? i + 1 : i;
         const match = [...list.slice(from), ...list.slice(0, from)].find((item) => (item.getAttribute("aria-label") || item.textContent).trim().toLowerCase().startsWith(text));
         if (match) match.focus();
      }
   };
   // The pointer moves the focus with it, so the keyboard carries on from the row under it.
   const onMenuPointer = (event) => {
      const item = event.target.closest("[role^=menuitem]");
      if (item && item.getAttribute("aria-disabled") !== "true" && item !== document.activeElement) item.focus();
   };

   const choose = () => {
      close(true);
   };

   return (
      <div className="flex items-center gap-2">
                  <div ref={wrapRef} id="dd-actions-wrap" className="relative">
                     <button ref={buttonRef} type="button" id="dd-actions-button" onClick={() => (menu ? close(true) : setMenu("first"))} onKeyDown={onButtonKey} aria-haspopup="menu" aria-expanded={menu ? "true" : "false"} aria-controls="dd-actions-menu" className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px aria-expanded:bg-neutral-50 motion-reduce:transition-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50 dark:aria-expanded:bg-neutral-800">{title}<svg className="size-4 shrink-0 text-neutral-600 transition-transform duration-150 group-aria-expanded:rotate-180 motion-reduce:transition-none dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                     <div ref={menuRef} id="dd-actions-menu" role="menu" aria-labelledby="dd-actions-button" data-open={menu ? "" : undefined} onKeyDown={onMenuKey} onPointerMove={onMenuPointer} className="absolute top-full right-0 z-30 mt-1.5 hidden w-60 origin-top rounded-xl bg-white p-1 shadow-lg ring-1 ring-neutral-950/10 not-data-open:scale-95 not-data-open:opacity-0 data-open:block data-[align=start]:right-auto data-[align=start]:left-0 data-[side=top]:top-auto data-[side=top]:bottom-full data-[side=top]:mt-0 data-[side=top]:mb-1.5 data-[side=top]:origin-bottom motion-safe:transition-[opacity,scale,display] motion-safe:transition-discrete motion-safe:duration-150 motion-safe:ease-out dark:bg-neutral-900 dark:ring-neutral-800 motion-safe:starting:scale-95 motion-safe:starting:opacity-0">
                        {items_list.map((item, i) => {
                            return ( <button key={i} type="button" role="menuitem" tabIndex="-1" onClick={() => { choose(); item.action(); }} className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm whitespace-nowrap text-neutral-950 transition-colors duration-150 select-none hover:bg-neutral-100 focus:bg-neutral-100 focus:outline-hidden aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent motion-reduce:transition-none sm:h-8 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50 dark:aria-disabled:hover:bg-transparent">{item.label}</button>)
                        })}
                       
                                               
                     </div>
                  </div>
        
               </div>
   );
}