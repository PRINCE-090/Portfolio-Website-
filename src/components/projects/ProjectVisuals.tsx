import {
  Activity,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  Filter,
  Lock,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';

export function AlgoSenseVisual() {
  const patterns = [
    'Two Pointers',
    'Sliding Window',
    'Binary Search',
    'Dynamic Prog.',
    'Graph / BFS',
    'Backtracking',
    'Greedy',
    'Heap / Stack',
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-border-default bg-bg-void/90 p-4 sm:p-5"
    >
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative flex flex-col gap-4">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-accent-300">
            <span className="rounded bg-accent-500/15 px-1.5 py-0.5 text-[10px] font-medium text-accent-300">
              POST
            </span>
            <span className="text-text-secondary">/analyze</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-text-tertiary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            13.37 ms
          </span>
        </div>

        {/* Input -> Hybrid Engines */}
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-border-subtle bg-bg-surface/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-tertiary">
              Input Source
            </p>
            <p className="mt-1.5 text-xs font-medium text-text-primary">
              Problem Statement / LeetCode URL
            </p>
            <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/[0.07]" />
            <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-white/[0.05]" />
          </div>

          <div className="flex justify-center text-accent-400/70">
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <ArrowRight className="hidden h-4 w-4 sm:block" />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-border-accent/45 bg-accent-500/[0.06] px-3 py-2">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent-300" />
              <span className="text-[11px] font-medium text-text-primary">
                Weighted Heuristic Engine
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border-default bg-bg-surface/90 px-3 py-2">
              <Cpu className="h-3.5 w-3.5 shrink-0 text-accent-400" />
              <span className="text-[11px] font-medium text-text-primary">
                TF-IDF Classifier
              </span>
            </div>
          </div>
        </div>

        {/* 8 Pattern Outputs */}
        <div className="rounded-xl border border-border-subtle bg-bg-surface/75 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-tertiary">
              8 Pattern Classes
            </span>
            <span className="font-mono text-[10px] text-accent-300">
              Hybrid Output
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {patterns.map((pattern, idx) => (
              <div
                key={pattern}
                className={
                  idx === 1
                    ? 'rounded-lg border border-border-accent bg-accent-500/12 px-2 py-1 text-center font-mono text-[10px] font-medium text-accent-200'
                    : 'rounded-lg border border-border-subtle bg-white/[0.025] px-2 py-1 text-center font-mono text-[10px] text-text-tertiary'
                }
              >
                {pattern}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function RetinExVisual() {
  const steps = [
    { label: 'Retinal Scan', sub: 'Secure serve', icon: Eye },
    { label: 'MATLAB QC', sub: 'Quality check', icon: Activity },
    { label: 'Async Queue', sub: 'AI inference', icon: Database },
    { label: 'Doctor Review', sub: 'RBAC approval', icon: CheckCircle2 },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-teal-400/20 bg-gradient-to-br from-[#03100f] via-bg-void to-[#040d0c] p-4"
    >
      {/* Subtle retinal scan reticle */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-teal-300/15" />
      <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full border border-dashed border-teal-300/15" />

      <div className="relative flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-300/90">
            <Activity className="h-3.5 w-3.5" />
            Screening Pipeline
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/25 bg-teal-400/10 px-2 py-0.5 font-mono text-[9.5px] text-teal-200">
            <Lock className="h-2.5 w-2.5" />
            JWT · RBAC
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map(({ label, sub, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5"
            >
              <Icon className="h-3.5 w-3.5 text-teal-300" />
              <span className="text-[11px] font-medium leading-tight text-text-primary">
                {label}
              </span>
              <span className="font-mono text-[9.5px] text-text-tertiary">
                {sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NetInspectVisual() {
  const rows = [
    { id: 'pkt_01', route: 'hash[0x4a] → bucket_02', action: 'INSPECT', pass: true },
    { id: 'pkt_02', route: 'hash[0x7c] → bucket_05', action: 'ALLOW', pass: true },
    { id: 'pkt_03', route: 'rule_match → filter_03', action: 'DROP', pass: false },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-border-default bg-bg-void/95 p-4"
    >
      {/* Subtle packet stream lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(52,211,153,0.08) 0px, rgba(52,211,153,0.08) 1px, transparent 1px, transparent 22px)',
        }}
      />

      <div className="relative flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-300">
            <Terminal className="h-3.5 w-3.5" />
            Packet Engine · C++
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border-accent/40 bg-accent-500/10 px-2 py-0.5 font-mono text-[9.5px] text-accent-200">
            <ShieldCheck className="h-2.5 w-2.5" />
            ASan · UBSan
          </span>
        </div>

        <div className="flex flex-col gap-1.5 font-mono text-[10.5px]">
          {rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle bg-bg-surface/85 px-2.5 py-1.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                {row.pass ? (
                  <Network className="h-3 w-3 shrink-0 text-accent-400" />
                ) : (
                  <Filter className="h-3 w-3 shrink-0 text-amber-300/90" />
                )}
                <span className="shrink-0 text-text-primary">{row.id}</span>
                <span className="truncate text-text-tertiary">{row.route}</span>
              </div>
              <span
                className={
                  row.pass
                    ? 'shrink-0 rounded bg-accent-500/15 px-1.5 py-0.5 text-[9.5px] text-accent-300'
                    : 'shrink-0 rounded bg-amber-400/15 px-1.5 py-0.5 text-[9.5px] text-amber-200'
                }
              >
                {row.action}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
