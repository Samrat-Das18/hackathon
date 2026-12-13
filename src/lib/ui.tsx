import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { HealthCategory } from '@/types';

export const categoryColors: Record<HealthCategory, { badge: string; dot: string; hex: string; label: string }> = {
  Healthy: {
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    dot: 'bg-emerald-500',
    hex: '#10b981',
    label: 'Healthy vegetation',
  },
  Moderate: {
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
    dot: 'bg-amber-500',
    hex: '#f59e0b',
    label: 'Moderate vegetation',
  },
  Stressed: {
    badge: 'bg-red-50 text-red-700 ring-1 ring-red-200',
    dot: 'bg-red-500',
    hex: '#ef4444',
    label: 'Potential crop stress',
  },
};

export function ndviCategory(ndvi: number): HealthCategory {
  if (ndvi >= 0.6) return 'Healthy';
  if (ndvi >= 0.45) return 'Moderate';
  return 'Stressed';
}

export function ndviInterpretation(ndvi: number): string {
  if (ndvi >= 0.6)
    return 'Dense, healthy vegetation. Crops appear to be growing well in most of the field.';
  if (ndvi >= 0.45)
    return 'Moderate vegetation. Some areas may need attention — consider a field inspection.';
  return 'Low vegetation index. There may be crop stress — inspect the field as soon as possible.';
}

export function sampleTag(className = ''): string {
  return `inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200 ${className}`;
}

export function HealthIndicator({ category, className = '' }: { category: HealthCategory; className?: string }) {
  const c = categoryColors[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${c.badge} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {category}
    </span>
  );
}

export function TrendPill({ value }: { value: number }) {
  if (Math.abs(value) < 0.5) {
    return (
      <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-500">
        <Minus className="h-4 w-4" /> No real change
      </span>
    );
  }
  const up = value > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 text-sm font-medium ${
        up ? 'text-emerald-600' : 'text-red-600'
      }`}
    >
      {up ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
      {up ? '+' : ''}
      {value.toFixed(1)}% vs last month
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200">
        {icon}
      </div>
      <p className="text-sm font-semibold text-slate-700">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>
    </div>
  );
}
