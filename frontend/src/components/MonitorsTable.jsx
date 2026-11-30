const STATUS = {
    up:       { label: "Up",       dot: "bg-green-500", pill: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20" },
    down:     { label: "Down",     dot: "bg-red-500",   pill: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20"             },
    degraded: { label: "Degraded", dot: "bg-amber-500", pill: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20" },
};

const MONITORS = [
    { key: "api-prod",    name: "Production API",      endpoint: "https://api.kestrel.io/health",      status: "up",       uptime: 99.98, latency: 142,  code: 200, checked: "1m ago"  },
    { key: "web-prod",    name: "Web App",             endpoint: "https://app.kestrel.io",             status: "up",       uptime: 99.91, latency: 210,  code: 200, checked: "1m ago"  },
    { key: "auth",        name: "Auth Service",        endpoint: "https://auth.kestrel.io/ping",       status: "degraded", uptime: 97.40, latency: 834,  code: 200, checked: "2m ago"  },
    { key: "payments",    name: "Payments Gateway",    endpoint: "https://pay.kestrel.io/status",      status: "down",     uptime: 81.20, latency: null, code: 503, checked: "2m ago"  },
    { key: "cdn",         name: "CDN Edge",            endpoint: "https://cdn.kestrel.io/probe",       status: "up",       uptime: 100,   latency: 18,   code: 200, checked: "1m ago"  },
    { key: "db-replica",  name: "DB Read Replica",     endpoint: "https://db.kestrel.io/health",       status: "up",       uptime: 99.80, latency: 56,   code: 200, checked: "3m ago"  },
    { key: "workers",     name: "Background Workers",  endpoint: "https://workers.kestrel.io/ping",    status: "degraded", uptime: 94.10, latency: 1240, code: 200, checked: "2m ago"  },
    { key: "smtp",        name: "Email (SMTP)",        endpoint: "https://mail.kestrel.io/probe",      status: "up",       uptime: 99.50, latency: 98,   code: 200, checked: "5m ago"  },
    { key: "storage",     name: "Object Storage",      endpoint: "https://storage.kestrel.io/health",  status: "up",       uptime: 100,   latency: 34,   code: 200, checked: "1m ago"  },
    { key: "search",      name: "Search Service",      endpoint: "https://search.kestrel.io/status",   status: "down",     uptime: 73.60, latency: null, code: 503, checked: "2m ago"  },
];

// Uptime bar: green above 99, amber 95–99, red below 95
function UptimeBar({ value }) {
    const color = value >= 99 ? "bg-green-500" : value >= 95 ? "bg-amber-500" : "bg-red-500";
    return (
        <div className="flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700" aria-hidden="true">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
            </div>
            <span className="tabular-nums text-neutral-950 dark:text-neutral-50">{value.toFixed(2)}%</span>
        </div>
    );
}

// Label used above each value in the mobile card layout
function Field({ label, children }) {
    return (
        <div>
            <p className="mb-0.5 text-xs text-neutral-500 dark:text-neutral-400">{label}</p>
            {children}
        </div>
    );
}

const MonitorsTable = () => {
    return (
        <div className="rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">

            {/* ── Desktop table (md and up) ─────────────────────────── */}
            <table className="hidden w-full text-left text-sm md:table">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                    <tr>
                        <th scope="col" className="px-4 py-2.5 font-medium">Monitor</th>
                        <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
                        <th scope="col" className="px-4 py-2.5 font-medium">Uptime (30d)</th>
                        <th scope="col" className="px-4 py-2.5 font-medium">Latency</th>
                        <th scope="col" className="px-4 py-2.5 font-medium">Code</th>
                        <th scope="col" className="px-4 py-2.5 pr-5 font-medium">Last checked</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {MONITORS.map((m) => {
                        const s = STATUS[m.status];
                        return (
                            <tr key={m.key} className="transition-colors duration-150 hover:bg-neutral-50 motion-reduce:transition-none dark:hover:bg-neutral-800/50">
                                {/* Monitor name + endpoint */}
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${s.dot}`} />
                                        <div className="min-w-0">
                                            <p className="font-medium text-neutral-950 dark:text-neutral-50">{m.name}</p>
                                            <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">{m.endpoint}</p>
                                        </div>
                                    </div>
                                </td>
                                {/* Status pill */}
                                <td className="px-4 py-3">
                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${s.pill}`}>
                                        <span aria-hidden="true" className={`size-1.5 rounded-full ${s.dot}`} />
                                        {s.label}
                                    </span>
                                </td>
                                {/* Uptime bar */}
                                <td className="px-4 py-3 text-sm">
                                    <UptimeBar value={m.uptime} />
                                </td>
                                {/* Latency */}
                                <td className="px-4 py-3 tabular-nums text-neutral-950 dark:text-neutral-50">
                                    {m.latency !== null ? `${m.latency} ms` : <span className="text-neutral-400 dark:text-neutral-500">—</span>}
                                </td>
                                {/* HTTP code */}
                                <td className="px-4 py-3">
                                    <span className={`font-mono text-xs font-medium ${m.code === 200 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                                        {m.code}
                                    </span>
                                </td>
                                {/* Last checked */}
                                <td className="px-4 py-3 pr-5 text-neutral-500 dark:text-neutral-400">{m.checked}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {/* ── Mobile cards (below md) ───────────────────────────── */}
            <ul className="divide-y divide-neutral-200 md:hidden dark:divide-neutral-800">
                {MONITORS.map((m) => {
                    const s = STATUS[m.status];
                    return (
                        <li key={m.key} className="p-4">
                            {/* Header row: dot + name + status pill */}
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                    <span aria-hidden="true" className={`mt-0.5 size-2 shrink-0 rounded-full ${s.dot}`} />
                                    <div className="min-w-0">
                                        <p className="font-medium text-neutral-950 dark:text-neutral-50">{m.name}</p>
                                        <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">{m.endpoint}</p>
                                    </div>
                                </div>
                                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${s.pill}`}>
                                    <span aria-hidden="true" className={`size-1.5 rounded-full ${s.dot}`} />
                                    {s.label}
                                </span>
                            </div>

                            {/* Detail grid */}
                            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                                <Field label="Uptime (30d)">
                                    <UptimeBar value={m.uptime} />
                                </Field>
                                <Field label="Latency">
                                    <p className="text-sm tabular-nums text-neutral-950 dark:text-neutral-50">
                                        {m.latency !== null ? `${m.latency} ms` : <span className="text-neutral-400">—</span>}
                                    </p>
                                </Field>
                                <Field label="HTTP Code">
                                    <span className={`font-mono text-sm font-medium ${m.code === 200 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                                        {m.code}
                                    </span>
                                </Field>
                                <Field label="Last checked">
                                    <p className="text-sm text-neutral-950 dark:text-neutral-50">{m.checked}</p>
                                </Field>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default MonitorsTable;
