import { useRef, useState } from "react";
import EditMonitorModal from "../components/EditMonitorModal";

// 24 hourly latency readings (ms). Each point maps to x = i*(600/23), y = 200-(v/500)*200
const LATENCY_VALUES = [182, 169, 178, 171, 165, 189, 171, 177, 161, 181, 167, 185, 170, 160, 178, 163, 171, 155, 162, 148, 164, 153, 158, 165];
const LATENCY_DATES = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00", "07:00", "08:00", "09:00"];
const MAX_MS = 500;

const toY = (v) => 200 - (v / MAX_MS) * 200;
const toX = (i) => (i / (LATENCY_VALUES.length - 1)) * 600;

const LINE = LATENCY_VALUES.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(" ");
const AREA = LINE + ` L600 200 L0 200 Z`;

const STATUS_PILL = {
    up: { label: "Up", dot: "bg-green-500", pill: "bg-green-50 text-green-700 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20" },
    down: { label: "Down", dot: "bg-red-500", pill: "bg-red-50 text-red-700 ring-red-600/20 ring-inset dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20" },
};

const UPTIME_CHECKS = Array.from({ length: 60 }, (_, i) => i % 11 !== 0);

const RECENT_LOGS = [
    { timestamp: "2026-11-30 10:14:00", status: "up", code: 200, latency: "142ms" },
    { timestamp: "2026-11-30 10:13:00", status: "up", code: 200, latency: "138ms" },
    { timestamp: "2026-11-30 10:12:00", status: "up", code: 200, latency: "156ms" },
    { timestamp: "2026-11-30 10:11:00", status: "down", code: 503, latency: "—" },
    { timestamp: "2026-11-30 10:10:00", status: "up", code: 200, latency: "129ms" },
];

const MonitorDashboard = () => {
    const plotRef = useRef(null);
    const [hover, setHover] = useState(null);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const [monitorData, setMonitorData] = useState({
        key: "stripe-payments",
        name: "Stripe Payments API",
        endpoint: "https://api.stripe.com/v1/charges",
        method: "GET",
        frequency: "1",
        timeout: "10",
    });

    const onPlotMove = (event) => {
        const last = LATENCY_VALUES.length - 1;
        const box = plotRef.current.getBoundingClientRect();
        setHover(Math.max(0, Math.min(last, Math.round(((event.clientX - box.left) / box.width) * last))));
    };

    const point = hover === null ? null : (() => {
        const xPct = (hover / (LATENCY_VALUES.length - 1)) * 100;
        const yPct = (toY(LATENCY_VALUES[hover]) / 200) * 100;
        return { xPct, yPct, ms: LATENCY_VALUES[hover], date: LATENCY_DATES[hover], flip: xPct > 60 };
    })();

    const handleSaveMonitor = (formData) => {
        setMonitorData((prev) => ({ ...prev, ...formData }));
        setIsEditOpen(false);
    };

    const handleDeleteMonitor = (key) => {
        alert(`Monitor ${key} deleted successfully.`);
        setIsEditOpen(false);
    };

    return (
        <main className="@container mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 bg-[#0A0A0A]">

            {/* ── Header ───────────────────────────────────────────── */}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{monitorData.name}</h1>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-green-700 ring-1 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20">
                            <span aria-hidden="true" className="relative flex size-1.5">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75 motion-reduce:animate-none"></span>
                                <span className="relative size-1.5 rounded-full bg-green-500"></span>
                            </span>
                            Up
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{monitorData.endpoint} · Checked every {monitorData.frequency} min · Updated just now</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button type="button" className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50">
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
                        Test now
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsEditOpen(true)}
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-3.5 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
                    >
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z" /></svg>
                        Edit monitor
                    </button>
                </div>
            </div>

            {/* ── Stats ────────────────────────────────────────────── */}
            <h2 className="sr-only">Monitor summary</h2>
            <div className="mt-6 grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-4">
                <div className="@container rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Current status</p>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></svg>
                        </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                        <p className="mt-2 shrink-0 text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">UP</p>
                    </div>
                    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 font-medium whitespace-nowrap text-green-700 tabular-nums dark:bg-green-500/10 dark:text-green-400">
                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                            <span className="sr-only">Up </span>99.94%
                        </span>
                        uptime last 30d
                    </p>
                </div>
                <div className="@container rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg response time</p>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></svg>
                        </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                        <p className="mt-2 shrink-0 text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">138<span className="text-base font-medium text-neutral-600 dark:text-neutral-400"> ms</span></p>
                        <svg className="mb-1.5 h-8 max-w-24 min-w-10 flex-1 overflow-visible" viewBox="0 0 100 32" preserveAspectRatio="none" role="img" aria-label="Trending down over 24h"><path d="M0 8 L14 12 L28 10 L42 14 L57 16 L71 13 L85 18 L100 20" fill="none" className="stroke-zinc-950 dark:stroke-zinc-50" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
                    </div>
                    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 font-medium whitespace-nowrap text-green-700 tabular-nums dark:bg-green-500/10 dark:text-green-400">
                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 7 10 10" /><path d="M17 7v10H7" /></svg>
                            <span className="sr-only">Down </span>12ms
                        </span>
                        vs prior 24h
                    </p>
                </div>
                <div className="@container rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">P95 response time</p>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>
                        </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                        <p className="mt-2 shrink-0 text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">290<span className="text-base font-medium text-neutral-600 dark:text-neutral-400"> ms</span></p>
                        <svg className="mb-1.5 h-8 max-w-24 min-w-10 flex-1 overflow-visible" viewBox="0 0 100 32" preserveAspectRatio="none" role="img" aria-label="Stable over 24h"><path d="M0 18 L14 16 L28 19 L42 17 L57 15 L71 18 L85 16 L100 17" fill="none" className="stroke-zinc-950 dark:stroke-zinc-50" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
                    </div>
                    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 font-medium whitespace-nowrap text-green-700 tabular-nums dark:bg-green-500/10 dark:text-green-400">
                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 7 10 10" /><path d="M17 7v10H7" /></svg>
                            <span className="sr-only">Down </span>8ms
                        </span>
                        vs prior 24h
                    </p>
                </div>
                <div className="@container rounded-xl bg-white p-5 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">7-day uptime</p>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50">
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                        </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                        <p className="mt-2 shrink-0 text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">99.94<span className="text-base font-medium text-neutral-600 dark:text-neutral-400">%</span></p>
                        <svg className="mb-1.5 h-8 max-w-24 min-w-10 flex-1 overflow-visible" viewBox="0 0 100 32" preserveAspectRatio="none" role="img" aria-label="Stable uptime over 7 days"><path d="M0 4 L14 4 L28 4 L42 4 L57 4 L71 20 L85 4 L100 4" fill="none" className="stroke-zinc-950 dark:stroke-zinc-50" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
                    </div>
                    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 font-medium whitespace-nowrap text-green-700 tabular-nums dark:bg-green-500/10 dark:text-green-400">
                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                            <span className="sr-only">Up </span>0.03 pts
                        </span>
                        vs prior 7 days
                    </p>
                </div>
            </div>

            {/* ── Chart + Uptime Checks ─────────────────────────────── */}
            <div className="mt-4 grid gap-4 @4xl:grid-cols-3">

                {/* Latency chart */}
                <section aria-labelledby="latency-chart-title" className="min-w-0 rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 @4xl:col-span-2 dark:bg-neutral-900 dark:ring-neutral-800">
                    <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 px-5 pt-5">
                        <div className="min-w-0">
                            <h2 id="latency-chart-title" className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Response latency</h2>
                            <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400"><span className="font-medium text-neutral-950 tabular-nums dark:text-neutral-50">138ms</span> avg over the last 24 hours</p>
                        </div>
                    </header>
                    <ul aria-label="Legend" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 px-5 text-xs text-neutral-600 dark:text-neutral-400">
                        <li className="flex items-center gap-1.5"><span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-zinc-950 dark:bg-zinc-50"></span>Latency (ms)</li>
                    </ul>
                    <figure className="px-5 pt-4 pb-5">
                        <figcaption className="sr-only">Response latency over the last 24 hours, ranging from 118ms to 165ms with an average of 138ms.</figcaption>
                        <div ref={plotRef} onPointerMove={onPlotMove} onPointerLeave={() => setHover(null)} className="group/plot relative ml-10 h-48 sm:h-52">
                            {/* Y-axis labels */}
                            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-10 flex w-8 flex-col justify-between text-right text-[11px] text-neutral-600 tabular-nums dark:text-neutral-400">
                                <span className="-mt-1.5">500</span><span>400</span><span>300</span><span>200</span><span>100</span><span className="-mb-1.5">0</span>
                            </div>
                            {/* Grid lines */}
                            <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M0 0H600M0 40H600M0 80H600M0 120H600M0 160H600" fill="none" className="stroke-neutral-200 dark:stroke-neutral-800" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
                                <path d="M0 200H600" className="stroke-neutral-300 dark:stroke-neutral-700" vectorEffect="non-scaling-stroke" />
                            </svg>
                            {/* Chart area + line */}
                            <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
                                <path d={AREA} className="fill-zinc-950/5 dark:fill-zinc-50/10" />
                                <path d={LINE} fill="none" className="stroke-zinc-950 dark:stroke-zinc-50" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                            </svg>
                            {/* Crosshair */}
                            {point && <div aria-hidden="true" style={{ left: `${point.xPct}%` }} className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-neutral-400 dark:bg-neutral-600" />}
                            {/* Dot on line */}
                            {point && <span aria-hidden="true" style={{ left: `${point.xPct}%`, top: `${point.yPct}%` }} className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-zinc-950 shadow-xs dark:border-neutral-900 dark:bg-zinc-50" />}
                            {/* Tooltip */}
                            {point && (
                                <div aria-hidden="true" style={{ left: point.flip ? `calc(${point.xPct}% - 12px)` : `calc(${point.xPct}% + 12px)` }} className={`pointer-events-none absolute top-0 z-10 w-40 rounded-lg bg-white p-2.5 text-xs shadow-lg ring-1 ring-neutral-950/10 dark:bg-neutral-800 dark:ring-neutral-700${point.flip ? " -translate-x-full" : ""}`}>
                                    <p className="font-medium text-neutral-950 dark:text-neutral-50">{point.date}</p>
                                    <p className="mt-1.5 flex items-center gap-1.5 text-neutral-600 dark:text-neutral-300">
                                        <span className="h-0.5 w-3 rounded-full bg-zinc-950 dark:bg-zinc-50"></span>
                                        Latency
                                        <span className="ml-auto font-medium text-neutral-950 tabular-nums dark:text-neutral-50">{point.ms} ms</span>
                                    </p>
                                </div>
                            )}
                        </div>
                        {/* X-axis labels */}
                        <div aria-hidden="true" className="relative mt-2 ml-10 h-4 text-[11px] whitespace-nowrap text-neutral-600 tabular-nums dark:text-neutral-400">
                            <span className="absolute left-0">10:00</span>
                            <span className="absolute left-[25%] -translate-x-1/2">16:00</span>
                            <span className="absolute left-[50%] -translate-x-1/2">22:00</span>
                            <span className="absolute left-[75%] -translate-x-1/2">04:00</span>
                            <span className="absolute right-0">10:00</span>
                        </div>
                    </figure>
                </section>

                {/* Uptime checks */}
                <section aria-labelledby="uptime-checks-title" className="@container relative min-w-0 rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <header className="flex items-start justify-between gap-4 px-5 pt-5">
                        <div className="min-w-0">
                            <h2 id="uptime-checks-title" className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Last 60 checks</h2>
                            <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">1-minute interval</p>
                        </div>
                    </header>
                    <div className="px-5 pt-4 pb-5">
                        <div className="flex flex-wrap gap-1" role="list" aria-label="Uptime check results">
                            {UPTIME_CHECKS.map((up, i) => (
                                <span
                                    key={i}
                                    role="listitem"
                                    aria-label={`Check ${60 - i}: ${up ? "up" : "down"}`}
                                    className={`size-3.5 rounded-sm ring-1 ring-inset ${up ? "bg-green-600/50 ring-green-600/50 dark:bg-green-600 dark:ring-green-400" : "bg-red-500/50 ring-red-600/50 dark:bg-red-700 dark:ring-red-400"}`}
                                />
                            ))}
                        </div>
                        <div className="mt-3 flex items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400 xl:absolute xl:bottom-4">
                            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-sm bg-green-600/20 ring-1 ring-inset ring-green-600 dark:ring-green-400"></span>Up</span>
                            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-sm bg-red-500/20 ring-1 ring-inset ring-red-700 dark:ring-red-400"></span>Down</span>
                        </div>
                    </div>
                </section>
            </div>

            {/* ── Recent check logs ─────────────────────────────────── */}
            <section aria-labelledby="logs-title" className="mt-4 overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                <header className="flex items-start justify-between gap-4 px-5 pt-5 pb-4">
                    <div className="min-w-0">
                        <h2 id="logs-title" className="text-base font-semibold text-neutral-950 dark:text-neutral-50">Recent check logs</h2>
                        <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">Last 5 checks for this monitor</p>
                    </div>
                    <a href="#" className="shrink-0 rounded-sm text-sm font-medium whitespace-nowrap text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50">View all</a>
                </header>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="border-y border-neutral-200 bg-neutral-50 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                            <tr>
                                <th scope="col" className="py-2.5 pr-4 pl-5 font-medium">Timestamp</th>
                                <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
                                <th scope="col" className="px-4 py-2.5 text-right font-medium">HTTP code</th>
                                <th scope="col" className="py-2.5 pr-5 pl-4 text-right font-medium">Latency</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                            {RECENT_LOGS.map((log, i) => {
                                const s = STATUS_PILL[log.status];
                                return (
                                    <tr key={i} className="transition-colors duration-150 hover:bg-neutral-50 motion-reduce:transition-none dark:hover:bg-neutral-800/50">
                                        <td className="py-3 pr-4 pl-5 font-mono text-[13px] text-neutral-950 dark:text-neutral-50">{log.timestamp}</td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ${s.pill}`}>
                                                <span aria-hidden="true" className={`size-1.5 rounded-full ${s.dot}`}></span>
                                                {s.label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className={`font-mono text-xs font-medium ${log.code === 200 ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}>{log.code}</span>
                                        </td>
                                        <td className="py-3 pr-5 pl-4 text-right text-neutral-600 tabular-nums dark:text-neutral-400">{log.latency}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Edit Monitor Modal */}
            <EditMonitorModal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                onSave={handleSaveMonitor}
                onDelete={handleDeleteMonitor}
                monitor={monitorData}
            />

        </main>
    );
};

export default MonitorDashboard;
