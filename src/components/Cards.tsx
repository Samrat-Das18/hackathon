import { Info } from 'lucide-react';
import { useState } from 'react';

export function StatCard({
  icon,
  label,
  value,
  sub,
  accent = 'text-emerald-600',
  bg = 'bg-emerald-50',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  accent?: string;
  bg?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg} ${accent}`}>
          {icon}
        </span>
      </div>
    </div>
  );
}

export function ChartCard({
  title,
  subtitle,
  children,
  tooltip,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  tooltip?: string;
  footer?: React.ReactNode;
}) {
  const [showTip, setShowTip] = useState(false);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
            {tooltip && (
              <button
                onClick={() => setShowTip((v) => !v)}
                onMouseEnter={() => setShowTip(true)}
                onMouseLeave={() => setShowTip(false)}
                className="text-slate-400 hover:text-slate-600"
                aria-label={`What is ${title}?`}
              >
                <Info className="h-4 w-4" />
              </button>
            )}
          </div>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {tooltip && <SampleTagSmall />}
      </div>
      {showTip && tooltip && (
        <p className="mb-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-800 ring-1 ring-emerald-100">
          {tooltip}
        </p>
      )}
      {children}
      {footer && <div className="mt-3 border-t border-slate-100 pt-3">{footer}</div>}
    </div>
  );
}

export function SampleTagSmall() {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200">
      Sample data
    </span>
  );
}
