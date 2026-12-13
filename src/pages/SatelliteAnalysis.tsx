import { useCallback, useRef, useState } from 'react';
import {
  UploadCloud,
  FileImage,
  Trash2,
  Satellite,
  Loader2,
  MapPin,
  ImageOff,
} from 'lucide-react';
import { HealthIndicator, ndviInterpretation, categoryColors } from '@/lib/ui';
import { EmptyState } from '@/lib/ui';
import { SampleTagSmall } from '@/components/Cards';
import { DEMO_FIELDS } from '@/data/demoData';
import type { Field } from '@/types';

interface Upload {
  file: string;
  preview: string;
}

const LEGEND = [
  { color: 'bg-emerald-500', label: 'Healthy vegetation' },
  { color: 'bg-amber-400', label: 'Moderate vegetation' },
  { color: 'bg-red-500', label: 'Potential crop stress' },
];

// Illustrative health-band split used to draw the visualization for demo fields.
const demoBands: Record<string, { healthy: number; moderate: number; stressed: number }> = {
  'field-a': { healthy: 78, moderate: 15, stressed: 7 },
  'field-b': { healthy: 54, moderate: 28, stressed: 18 },
  'field-c': { healthy: 26, moderate: 31, stressed: 43 },
};

function FieldMap({ field }: { field: Field }) {
  const bands = demoBands[field.id] ?? { healthy: 50, moderate: 30, stressed: 20 };
  // Grid of 48 cells (8 x 6); a simple visual stand-in for a vegetation health raster.
  const cells = Array.from({ length: 48 }, (_, i) => {
    const pos = i / 48;
    if (pos < bands.healthy / 100) return 'bg-emerald-500';
    if (pos < (bands.healthy + bands.moderate) / 100) return 'bg-amber-400';
    return 'bg-red-500';
  });
  return (
    <div>
      <div className="grid aspect-[4/3] w-full grid-cols-8 gap-0.5 overflow-hidden rounded-xl bg-slate-900 p-1.5">
        {cells.map((c, i) => (
          <div key={i} className={`rounded-[3px] ${c} opacity-90`} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {LEGEND.map((l) => (
          <span key={l.label} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
            <span className={`h-3 w-3 rounded ${l.color}`} />
            {l.label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-slate-400">
        Illustrative vegetation health map generated from sample data — not a real satellite image.
      </p>
    </div>
  );
}

export default function SatelliteAnalysis() {
  const [upload, setUpload] = useState<Upload | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [backendNote, setBackendNote] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    const file = files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setUpload({ file: file.name, preview: URL.createObjectURL(file) });
    setAnalyzed(false);
    setBackendNote(null);
  }, []);

  const removeUpload = () => {
    if (upload) URL.revokeObjectURL(upload.preview);
    setUpload(null);
    setAnalyzed(false);
  };

  const runAnalysis = async () => {
    setAnalyzing(true);
    setBackendNote(null);
    // In the final build this calls POST /analyze-image on the Flask backend.
    // The backend is not connected yet, so we simulate the round trip and fall
    // back to the selected sample field's demo result.
    await new Promise((r) => setTimeout(r, 1400));
    setAnalyzing(false);
    setAnalyzed(true);
    if (!selectedField) {
      setBackendNote(
        'Image analysis requires the multispectral processing backend, which is not connected yet. Showing sample results instead.'
      );
    }
  };

  const result = selectedField ?? DEMO_FIELDS[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Satellite Analysis</h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload a satellite image or pick a sample field to view crop-health results.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800">Upload satellite image</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Preview only for now — real NDVI needs multispectral (NIR + Red) data from the backend.
            </p>
            {!upload ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFiles(e.dataTransfer.files);
                }}
                onClick={() => inputRef.current?.click()}
                className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
                  dragOver
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/50'
                }`}
              >
                <UploadCloud className="h-10 w-10 text-emerald-600" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Drag & drop an image here, or click to browse
                </p>
                <p className="mt-1 text-xs text-slate-400">PNG, JPG or WEBP up to 10 MB</p>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-slate-200">
                  <img
                    src={upload.preview}
                    alt="Uploaded satellite image preview"
                    className="max-h-72 w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
                  <div className="flex min-w-0 items-center gap-2">
                    <FileImage className="h-4 w-4 shrink-0 text-emerald-600" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-slate-700">{upload.file}</p>
                      <p className="text-[11px] text-emerald-600">Ready · preview loaded</p>
                    </div>
                  </div>
                  <button
                    onClick={removeUpload}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            )}
            <button
              onClick={runAnalysis}
              disabled={analyzing}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Analyzing…
                </>
              ) : (
                <>
                  <Satellite className="h-4 w-4" /> Analyze image
                </>
              )}
            </button>
            {backendNote && (
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
                {backendNote}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Sample fields</h3>
              <SampleTagSmall />
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Select a field to view its sample monitoring results.
            </p>
            <div className="mt-4 space-y-2.5">
              {DEMO_FIELDS.map((field) => (
                <button
                  key={field.id}
                  onClick={() => {
                    setSelectedField(field);
                    setAnalyzed(true);
                    setBackendNote(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                    selectedField?.id === field.id
                      ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500'
                      : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {field.name} · {field.region}
                      </p>
                      <p className="text-xs text-slate-500">
                        {field.crop} · {field.areaHectares} ha
                      </p>
                    </div>
                  </div>
                  <HealthIndicator category={field.category} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {analyzed && result ? (
            <>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {selectedField ? 'Selected field' : 'Uploaded image'} — vegetation health
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {selectedField
                        ? `${selectedField.name} · ${selectedField.region}`
                        : 'Demo visualization for uploaded image'}
                    </p>
                  </div>
                  <SampleTagSmall />
                </div>
                <div className="mt-4">
                  {selectedField ? (
                    <FieldMap field={selectedField} />
                  ) : (
                    <div className="space-y-3">
                      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                        <div className="text-center">
                          <ImageOff className="mx-auto h-8 w-8" />
                          <p className="mt-2 px-6 text-xs">
                            Genuine NDVI coloring needs multispectral satellite bands processed by
                            the backend. This preview stays as uploaded.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                        {LEGEND.map((l) => (
                          <span key={l.label} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                            <span className={`h-3 w-3 rounded ${l.color}`} />
                            {l.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800">Analysis results</h3>
                  <SampleTagSmall />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                    <p className="text-[11px] font-medium text-slate-500">NDVI value</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">{result.ndvi.toFixed(2)}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3 ring-1 ring-emerald-100">
                    <p className="text-[11px] font-medium text-emerald-700">Healthy</p>
                    <p className="mt-1 text-xl font-bold text-emerald-800">
                      {result.healthyPercentage}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-red-50 p-3 ring-1 ring-red-100">
                    <p className="text-[11px] font-medium text-red-600">Potentially stressed</p>
                    <p className="mt-1 text-xl font-bold text-red-700">
                      {result.stressedPercentage}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                    <p className="text-[11px] font-medium text-slate-500">Field area</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">{result.areaHectares} ha</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
                  <span className="text-sm text-slate-600">Vegetation health category</span>
                  <HealthIndicator category={result.category} />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Summary: </span>
                  {ndviInterpretation(result.ndvi)} (Sample result based on demo data.)
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${categoryColors[result.category].dot}`} />
                  <span className="text-xs text-slate-500">
                    {categoryColors[result.category].label} — last analyzed {result.lastAnalyzed}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={<Satellite className="h-6 w-6" />}
              title="No image analyzed or field selected yet"
              description="Upload a satellite image and press Analyze, or choose one of the sample fields to see crop-health results with the health map, NDVI and summary."
            />
          )}
        </div>
      </div>
    </div>
  );
}
