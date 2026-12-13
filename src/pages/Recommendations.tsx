import {
  TriangleAlert,
  ClipboardCheck,
  CloudRain,
  AlertTriangle,
  Info,
  Droplets,
  Sprout,
} from 'lucide-react';
import { HealthIndicator, sampleTag } from '@/lib/ui';
import { SampleTagSmall } from '@/components/Cards';
import { DEMO_RECOMMENDATIONS, DEMO_FIELDS, DEMO_INSPECTION_TIPS } from '@/data/demoData';

const priorityStyles = {
  High: 'bg-red-50 text-red-700 ring-1 ring-red-200',
  Medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Low: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
};

const concernIcons: Record<string, React.ReactNode> = {
  'Potential water stress': <Droplets className="h-4 w-4 text-sky-600" />,
  'Possible irrigation issues': <CloudRain className="h-4 w-4 text-sky-600" />,
  'Uneven vegetation growth': <Sprout className="h-4 w-4 text-emerald-600" />,
  'Unusual vegetation changes': <AlertTriangle className="h-4 w-4 text-amber-600" />,
};

const attentionFields = DEMO_FIELDS.filter((f) => f.category !== 'Healthy');

export default function Recommendations() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Recommendations</h1>
        <p className="mt-1 text-sm text-slate-500">
          Simple, practical guidance based on the latest crop-health readings.
          <span className={sampleTag('ml-2')}>Sample data</span>
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-sm leading-relaxed text-amber-900">
            These are <strong>possible concerns</strong> based on vegetation index patterns — not
            confirmed diagnoses. Satellite readings alone cannot determine the exact cause of crop
            stress, so always confirm with an on-ground field visit.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4 text-red-500" />
              <h3 className="text-sm font-semibold text-slate-800">Areas needing attention</h3>
            </div>
            <SampleTagSmall />
          </div>
          <div className="mt-4 space-y-3">
            {attentionFields.map((field) => (
              <div
                key={field.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {field.name} <span className="font-normal text-slate-500">· {field.region}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    NDVI {field.ndvi.toFixed(2)} · {field.crop} · {field.areaHectares} ha
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <HealthIndicator category={field.category} />
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      field.category === 'Stressed' ? priorityStyles.High : priorityStyles.Medium
                    }`}
                  >
                    {field.category === 'Stressed' ? 'High priority' : 'Medium priority'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-emerald-600" />
            <h3 className="text-sm font-semibold text-slate-800">Field inspection suggestions</h3>
          </div>
          <ul className="mt-4 space-y-3">
            {DEMO_INSPECTION_TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-600">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-800">Possible agricultural concerns</h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Patterns the data may suggest — verify on the ground before acting.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {['Potential water stress', 'Uneven vegetation growth', 'Possible irrigation issues', 'Unusual vegetation changes'].map(
            (concern) => (
              <div
                key={concern}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3"
              >
                {concernIcons[concern]}
                <p className="text-sm font-medium text-slate-700">{concern}</p>
              </div>
            )
          )}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900">Recommendation cards</h2>
        <p className="mt-1 text-sm text-slate-500">What to check and what to do next, field by field.</p>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {DEMO_RECOMMENDATIONS.map((rec) => (
            <div
              key={rec.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[rec.priority]}`}
                >
                  {rec.priority} priority
                </span>
                <HealthIndicator category={rec.category} />
              </div>
              <h3 className="mt-3 text-sm font-bold leading-snug text-slate-900">{rec.issue}</h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {rec.fieldName} · {DEMO_FIELDS.find((f) => f.id === rec.fieldId)?.region} · NDVI{' '}
                {rec.ndvi.toFixed(2)}
              </p>
              <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-3 text-sm">
                <p className="leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Why: </span>
                  {rec.reason}
                </p>
                <p className="leading-relaxed text-slate-600">
                  <span className="font-semibold text-emerald-800">Suggested action: </span>
                  {rec.action}
                </p>
              </div>
              {rec.concerns.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {rec.concerns.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
