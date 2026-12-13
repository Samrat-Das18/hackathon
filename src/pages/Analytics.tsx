import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { Gauge, ChevronDown } from 'lucide-react';
import { ChartCard } from '@/components/Cards';
import { StatCard } from '@/components/Cards';
import { TrendPill, sampleTag } from '@/lib/ui';
import { DEMO_NDVI_TREND, DEMO_HEALTH_COMPARISON, DEMO_FIELDS, DEMO_OVERVIEW } from '@/data/demoData';

const pieData = [
  { name: 'Healthy vegetation', value: DEMO_OVERVIEW.healthyPercentage, color: '#10b981' },
  { name: 'Moderate vegetation', value: DEMO_OVERVIEW.moderatePercentage, color: '#f59e0b' },
  { name: 'Potential crop stress', value: DEMO_OVERVIEW.stressedPercentage, color: '#ef4444' },
];

const RANGES = ['Last 30 days', 'Last 3 months', 'Last 6 months'] as const;
type Range = (typeof RANGES)[number];

const rangeSlices: Record<Range, number> = {
  'Last 30 days': 2,
  'Last 3 months': 4,
  'Last 6 months': DEMO_HEALTH_COMPARISON.length,
};

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
  fontSize: 12,
};

export default function Analytics() {
  const [range, setRange] = useState<Range>('Last 3 months');
  const [open, setOpen] = useState(false);

  const comparison = DEMO_HEALTH_COMPARISON.slice(-rangeSlices[range]);
  const current = DEMO_HEALTH_COMPARISON[DEMO_HEALTH_COMPARISON.length - 1];
  const previous = DEMO_HEALTH_COMPARISON[DEMO_HEALTH_COMPARISON.length - 2];
  const change = current.healthy - previous.healthy;
  const latestNdvi = DEMO_NDVI_TREND[DEMO_NDVI_TREND.length - 1].ndvi;

  const ndviValues = DEMO_NDVI_TREND.map((p) => p.ndvi);
  const avgNdvi = ndviValues.reduce((a, b) => a + b, 0) / ndviValues.length;
  const maxNdvi = Math.max(...ndviValues);
  const minNdvi = Math.min(...ndviValues);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">
            Vegetation trends across your monitored fields.
            <span className={sampleTag('ml-2')}>Sample data</span>
          </p>
        </div>
        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-emerald-300 sm:w-48"
          >
            {range}
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>
          {open && (
            <div className="absolute right-0 z-10 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              {RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRange(r);
                    setOpen(false);
                  }}
                  className={`block w-full px-4 py-2.5 text-left text-sm hover:bg-emerald-50 ${
                    r === range ? 'bg-emerald-50 font-medium text-emerald-800' : 'text-slate-600'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Gauge className="h-5 w-5" />}
          label="Average NDVI"
          value={avgNdvi.toFixed(2)}
          sub="across recent captures"
          accent="text-sky-600"
          bg="bg-sky-50"
        />
        <StatCard
          icon={<Gauge className="h-5 w-5" />}
          label="Highest NDVI"
          value={maxNdvi.toFixed(2)}
          sub="best recorded reading"
          accent="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={<Gauge className="h-5 w-5" />}
          label="Lowest NDVI"
          value={minNdvi.toFixed(2)}
          sub="weakest recorded reading"
          accent="text-red-600"
          bg="bg-red-50"
        />
        <StatCard
          icon={<Gauge className="h-5 w-5" />}
          label="Total monitored area"
          value={`${DEMO_OVERVIEW.totalAreaHectares} ha`}
          sub={`${DEMO_FIELDS.length} fields`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard
            title="NDVI over time"
            subtitle="Vegetation index from recent satellite captures"
            tooltip="NDVI (Normalized Difference Vegetation Index) is a number between -1 and +1 that satellites use to measure how much healthy green vegetation is present. Higher values generally mean denser, healthier crops."
            footer={
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-500">
                  Latest recorded NDVI: <span className="font-semibold text-slate-800">{latestNdvi.toFixed(2)}</span>
                </p>
                <TrendPill value={change} />
              </div>
            }
          >
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_NDVI_TREND} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ndviFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 1]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <ReTooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="ndvi"
                    name="NDVI"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#ndviFill)"
                    dot={{ r: 3, fill: '#059669' }}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Interpretation: NDVI has been steadily rising, suggesting improving vegetation cover
              in the monitored period.
            </p>
          </ChartCard>
        </div>

        <ChartCard
          title="Crop health distribution"
          subtitle="Current share of vegetation condition"
          tooltip="This donut chart splits the monitored land into healthy (green), moderate (yellow) and potentially stressed (red) vegetation based on the latest sample readings."
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <ReTooltip formatter={(value) => `${value}%`} />
                <Legend
                  verticalAlign="bottom"
                  height={56}
                  iconType="circle"
                  formatter={(value) => <span className="text-xs text-slate-600">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <ChartCard
        title="Historical crop health comparison"
        subtitle={`Healthy vs stressed vegetation share — ${range.toLowerCase()}`}
        tooltip="This chart compares how the share of healthy, moderate and stressed vegetation changed between earlier and more recent observations. It uses demo data until historical satellite data is connected."
      >
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={comparison} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <ReTooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} />
              <Legend
                verticalAlign="top"
                height={30}
                iconType="circle"
                formatter={(value) => <span className="text-xs text-slate-600">{value}</span>}
              />
              <Line type="monotone" dataKey="healthy" name="Healthy %" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="moderate" name="Moderate %" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="stressed" name="Stressed %" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <p className="text-xs text-slate-500">
            Comparing {previous.date} with {current.date}
          </p>
          <TrendPill value={change} />
        </div>
      </ChartCard>
    </div>
  );
}
