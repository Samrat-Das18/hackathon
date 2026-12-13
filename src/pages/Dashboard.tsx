import { Link } from 'react-router-dom';
import {
  Satellite,
  Tractor,
  CircleCheck,
  TriangleAlert,
  ArrowRight,
  Activity,
  ClipboardList,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  Legend,
} from 'recharts';
import { StatCard, ChartCard, SampleTagSmall } from '@/components/Cards';
import { HealthIndicator, categoryColors, sampleTag } from '@/lib/ui';
import { DEMO_FIELDS, DEMO_OVERVIEW, DEMO_ACTIVITY } from '@/data/demoData';

const pieData = [
  { name: 'Healthy vegetation', value: DEMO_OVERVIEW.healthyPercentage, color: '#10b981' },
  { name: 'Moderate vegetation', value: DEMO_OVERVIEW.moderatePercentage, color: '#f59e0b' },
  { name: 'Potential crop stress', value: DEMO_OVERVIEW.stressedPercentage, color: '#ef4444' },
];

const activityStyles = {
  success: 'bg-emerald-100 text-emerald-600',
  warning: 'bg-amber-100 text-amber-600',
  danger: 'bg-red-100 text-red-600',
  info: 'bg-sky-100 text-sky-600',
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Overview of your monitored agricultural fields.
            <span className={sampleTag('ml-2')}>Sample data</span>
          </p>
        </div>
        <Link
          to="/analysis"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800"
        >
          <Satellite className="h-4 w-4" />
          Analyze satellite image
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Tractor className="h-5 w-5" />}
          label="Total monitored area"
          value={`${DEMO_OVERVIEW.totalAreaHectares} ha`}
          sub={`${DEMO_FIELDS.length} fields under monitoring`}
        />
        <StatCard
          icon={<CircleCheck className="h-5 w-5" />}
          label="Healthy crops"
          value={`${DEMO_OVERVIEW.healthyPercentage}%`}
          sub="of monitored vegetation"
          accent="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={<TriangleAlert className="h-5 w-5" />}
          label="Potentially stressed"
          value={`${DEMO_OVERVIEW.stressedPercentage}%`}
          sub="needs field inspection"
          accent="text-red-600"
          bg="bg-red-50"
        />
        <StatCard
          icon={<Activity className="h-5 w-5" />}
          label="Avg NDVI"
          value="0.55"
          sub="last capture Dec 10"
          accent="text-sky-600"
          bg="bg-sky-50"
        />
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
        <p className="text-sm font-medium text-emerald-900">
          Overall crop health summary
          <span className={sampleTag('ml-2 !bg-white')}>Sample data</span>
        </p>
        <p className="mt-1 text-sm text-emerald-800">{DEMO_OVERVIEW.summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <ChartCard title="Crop health distribution" subtitle="Share of monitored vegetation" tooltip="This chart splits the monitored land into three bands: healthy vegetation (green), moderate vegetation (yellow) and areas with potential crop stress (red). It is based on sample data.">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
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
                  height={36}
                  iconType="circle"
                  formatter={(value) => <span className="text-xs text-slate-600">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <div className="xl:col-span-2 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Monitored fields</h3>
                <p className="mt-0.5 text-xs text-slate-500">Latest analysis per field</p>
              </div>
              <SampleTagSmall />
            </div>
            <div className="space-y-3">
              {DEMO_FIELDS.map((field) => (
                <div
                  key={field.id}
                  className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:border-emerald-200 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-1.5 shrink-0 rounded-full ${categoryColors[field.category].dot}`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {field.name} <span className="font-normal text-slate-500">· {field.region}</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {field.crop} · {field.areaHectares} ha · NDVI {field.ndvi.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <HealthIndicator category={field.category} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-slate-500" />
                <h3 className="text-sm font-semibold text-slate-800">Recent monitoring activity</h3>
              </div>
              <SampleTagSmall />
            </div>
            <ul className="space-y-3">
              {DEMO_ACTIVITY.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${activityStyles[item.type].split(' ')[0]}`} />
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">{item.message}</p>
                    <p className="text-xs text-slate-400">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-emerald-950 px-6 py-5 text-emerald-50">
        <div>
          <p className="text-sm font-semibold">Latest analysis ready</p>
          <p className="mt-0.5 text-xs text-emerald-300/80">
            Field A · NDVI 0.72 · analyzed Dec 10 (sample result)
          </p>
        </div>
        <Link
          to="/analysis"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-400"
        >
          Open satellite analysis
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
