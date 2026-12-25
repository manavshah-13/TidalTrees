import React, { useRef, useState } from 'react';
import {
  ScanEye,
  Upload,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  FileImage,
  Info,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { BioButton } from '../components/ui/BioButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { TiltCard } from '../components/ui/TiltCard';
import type { SeverityType } from '../types';

interface AnalysisResult {
  summary: string;
  severity: SeverityType;
  confidence: number;
  tags: string[];
  recommendations: string[];
  simulated?: boolean;
}

interface AiValidationProps {
  onOpenReportModal?: () => void;
}

export const AiValidation: React.FC<AiValidationProps> = ({ onOpenReportModal }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [contextText, setContextText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file (JPEG, PNG, WebP, or GIF).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File exceeds the 10 MB limit.');
      return;
    }
    setSelectedFile(file);
    setResult(null);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(typeof reader.result === 'string' ? reader.result : null);
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast.error('Select a mangrove photograph first.');
      return;
    }
    setAnalyzing(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      if (contextText.trim()) {
        formData.append('context', contextText.trim());
      }
      const res = await api.post('/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const data = res.data || {};
      setResult({
        summary: data.summary || data.analysis || 'Ecological assessment complete.',
        severity: (['low', 'medium', 'high', 'critical'].includes(data.severity)
          ? data.severity
          : 'medium') as SeverityType,
        confidence:
          typeof data.confidence === 'number'
            ? data.confidence <= 1
              ? Math.round(data.confidence * 100)
              : Math.round(data.confidence)
            : 82,
        tags: Array.isArray(data.tags) ? data.tags : ['Canopy Scan', 'Tidal Zone'],
        recommendations: Array.isArray(data.recommendations)
          ? data.recommendations
          : ['Attach observation to a geolocated field report for ranger review.'],
        simulated: false,
      });
      toast.success('AI threat analysis completed.');
    } catch {
      // Offline heuristic fallback clearly marked as simulated
      setResult({
        summary:
          'Offline demo analysis: Canopy reflectance patterns suggest localized edge stress near tidal roots. Connect the FastAPI Gemini service for live multimodal inference.',
        severity: 'medium',
        confidence: 78,
        tags: ['Demo Heuristic', 'Canopy Edge', 'Tidal Substrate'],
        recommendations: [
          'Capture a wide-angle GPS-tagged photo during low tide.',
          'Submit a field report so regional guardians can verify on site.',
        ],
        simulated: true,
      });
      toast('Backend unreachable — showing clearly labeled offline preview.', {
        icon: 'ℹ️',
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const resetLab = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setContextText('');
    setResult(null);
  };

  const confidence = result?.confidence ?? 0;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (confidence / 100) * circumference;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0f1419]/20 bg-[#0d6e4f]/8 px-3 py-1">
          <ScanEye className="h-3.5 w-3.5 text-[#0d6e4f]" />
          <span className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#0d6e4f]">
            Gemini 1.5 Flash Vision Lab
          </span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
          AI ecological threat inspection
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Upload a mangrove canopy or shoreline image to evaluate visible degradation with magic-byte validation and prompt-injection guardrails.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Dropzone & Scanner */}
        <div className="lg:col-span-7 space-y-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files?.[0] || null);
            }}
            className={`bio-glass relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-md border-2 border-dashed p-6 text-center transition-all duration-300 ${
              isDragging
                ? 'border-[#0d6e4f] bg-[#0d6e4f]/8 scale-[1.01]'
                : 'border-[#0f1419]/20 hover:border-[#0d6e4f]/70'
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
            />

            {previewUrl ? (
              <div className="relative w-full overflow-hidden rounded-md border border-[#0f1419]/20">
                <img
                  src={previewUrl}
                  alt="Uploaded mangrove observation preview"
                  className="max-h-[360px] w-full object-cover"
                />
                {analyzing && (
                  <div className="absolute inset-0 bg-abyss/45 backdrop-blur-[1px]">
                    <div className="animate-laser-sweep absolute left-0 right-0 h-[2px] bg-[#0d6e4f]" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#0d6e4f]/60 bg-abyss/85 px-4 py-1.5 font-mono-data text-xs text-[#0d6e4f]">
                      Scanning canopy spectra...
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#0f1419]/24 bg-[#f5f6f5]">
                  <svg
                    className="animate-radar-spin absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)]"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      fill="none"
                      stroke="rgba(103, 232, 249, 0.75)"
                      strokeWidth="2"
                      strokeDasharray="44 132"
                      strokeLinecap="round"
                    />
                  </svg>
                  <Upload className="h-7 w-7 text-[#0d6e4f]" />
                </div>
                <p className="font-display text-lg font-semibold text-ink-primary">
                  Drop mangrove photo to scan
                </p>
                <p className="mt-1.5 text-xs text-ink-secondary">
                  JPEG, PNG, WebP, or GIF up to 10 MB
                </p>
                <BioButton
                  size="sm"
                  variant="secondary"
                  className="mt-5"
                  leftIcon={<FileImage className="h-4 w-4" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                >
                  Choose file
                </BioButton>
              </div>
            )}
          </div>

          <div className="bio-glass rounded-md p-5 space-y-3">
            <label
              htmlFor="ai-context"
              className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
            >
              Optional field note
            </label>
            <textarea
              id="ai-context"
              rows={2}
              value={contextText}
              onChange={(e) => setContextText(e.target.value)}
              placeholder="e.g., Observed at low tide near eastern channel..."
              className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
            />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <BioButton
                onClick={handleAnalyze}
                disabled={!selectedFile || analyzing}
                leftIcon={<Sparkles className="h-4 w-4" />}
              >
                {analyzing ? 'Analyzing...' : 'Run Vision Analysis'}
              </BioButton>
              {(selectedFile || result) && (
                <BioButton
                  variant="secondary"
                  onClick={resetLab}
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                >
                  Reset
                </BioButton>
              )}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5">
          <TiltCard className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-ink-primary">
                Diagnostic readout
              </h2>
              {result && (
                <StatusBadge
                  kind={result.severity}
                  pulse={result.severity === 'critical'}
                />
              )}
            </div>

            {result ? (
              <div className="mt-6 flex-1 space-y-6">
                {result.simulated && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#9a6518]/35 bg-[#f4ece0] p-3 text-xs text-[#6e460d]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6518]" />
                    <span>Offline preview result — backend `/api/analyze` unreachable.</span>
                  </div>
                )}

                {/* Circular SVG Confidence Meter */}
                <div className="flex items-center gap-5 rounded-md border border-[#0f1419]/14 bg-input-bg/75 p-4">
                  <svg className="h-32 w-32 -rotate-90 shrink-0" viewBox="0 0 132 132">
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke="rgba(34, 211, 238, 0.14)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke="url(#bioMeterGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="bioMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div>
                    <p className="font-mono-data text-3xl font-semibold text-ink-primary">
                      {result.confidence}%
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-[#0d6e4f]">
                      Confidence Score
                    </p>
                    <p className="mt-1 text-xs text-ink-secondary">
                      Estimated ecological certainty
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Assessment Summary
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                    {result.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {result.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#0f1419]/16 bg-[#0d6e4f]/8 px-2.5 py-1 font-mono-data text-[11px] text-[#0d6e4f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Recommended Action
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm text-ink-secondary">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0d6e4f]" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <BioButton onClick={onOpenReportModal} className="w-full">
                  Create Incident Report
                </BioButton>
              </div>
            ) : (
              <div className="mt-8 flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-[#0f1419]/14 bg-input-bg/45 p-8 text-center">
                <AlertTriangle className="mb-3 h-8 w-8 text-ink-muted" />
                <p className="text-sm font-medium text-ink-primary">Awaiting image input</p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  Upload a coastal photo and run analysis to view threat classification and confidence telemetry.
                </p>
              </div>
            )}
          </TiltCard>
        </div>
      </div>
    </section>
  );
};
